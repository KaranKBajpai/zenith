# Start from the official Python 3.14 image ("slim" = a small Linux base,
# which is why we added the tzdata package)
FROM python:3.14-slim

# Don't write .pyc files, and print logs immediately (so they show up in
# `fly logs` right away instead of sitting in a buffer)
ENV PYTHONDONTWRITEBYTECODE=1
ENV PYTHONUNBUFFERED=1

# Everything below happens inside /app in the container
WORKDIR /app

# Install dependencies first. Docker caches this step, so later deploys
# that only change code skip the slow install.
COPY requirements.txt .
RUN pip install --no-cache-dir -r requirements.txt

# Then copy the rest of the backend code
COPY . .

# Fly sends traffic to this port (must match internal_port in fly.toml)
EXPOSE 8080

# Start the server. 0.0.0.0 = accept connections from outside the container.
CMD ["uvicorn", "app.main:app", "--host", "0.0.0.0", "--port", "8080"]