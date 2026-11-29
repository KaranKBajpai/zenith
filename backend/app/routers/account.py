"""Things the signed-in user does to their account."""

import logging 

import requests
from fastapi import APIRouter, Depends, HTTPException, Response
from sqlalchemy import delete, select
from sqlalchemy.orm import Session

from app.auth import get_current_user
from app.config import settings
from app.database import get_db
from app.models import FollowedSatellite, Location, Pass, User

router = APIRouter()
logger = logging.getLogger(__name__)

CLERK_API_URL = "https://api.clerk.com/v1"


@router.delete("/api/me", status_code=204)
def delete_my_account(
    db: Session = Depends(get_db),
    user: User = Depends(get_current_user)
):

    # No id in the URL: "me" is whoever the token says. Nobody can delete
    # someone else's account through this.
    if not settings.clerk_secret_key:
        raise HTTPException(
            status_code=503,
            detail="Account deletion is not set up on this server."
        )

    user_id = user.id
    clerk_id = user.clerk_user_id

    # ---- Step 1: Delete their rows, but don't commit yet ----
    # Order matters because of foreign keys 
    my_location_ids = select(Location.id).where(Location.user_id == user_id)

    # Passes point at places, so they go first
    db.execute(delete(Pass).where(Pass.location_id.in_(my_location_ids)))
    db.execute(delete(FollowedSatellite).where(FollowedSatellite.user_id == user_id))

    # The user row points at their active place: clear that before deleting places.
    user.active_location_id = None
    db.flush() # Send it to Postgres now 

    db.execute(delete(Location).where(Location.user_id == user_id))
    db.delete(user)
    db.flush() # all deletes sent to Postgres

    # ---- Step 2: Delete their Clerk login ----
    try:
        response = requests.delete(
            f"{CLERK_API_URL}/users/{clerk_id}",
            # The secret key proves to Clerk that this request comes from our server.
            headers={"Authorization": f"Bearer {settings.clerk_secret_key}"},
            timeout=10,
        )
        # Clerk answers 404 if this login doesn't exist (already deleted)
        if response.status_code not in (200, 404):
            response.raise_for_status()
    except requests.RequestException:
        # Clerk failed: undo every database delete above. Nothing is lost,
        # and the user can simply try again.
        db.rollback()
        logger.exception("Clerk user deletion failed for user %s", user_id)
        raise HTTPException(
            status_code=502,
            detail="Couldn't delete your account right now. Nothing was removed. Please try again."
        )

    # ---- Step 3: Clerk succeeded, so make the database deletes permanent ----
    db.commit()
    # The id, not the email: keep personal data out of the logs.
    logger.info("Deleted user %s and their Clerk login", user_id)

    return Response(status_code=204)