FROM python:3.12-slim AS builder
WORKDIR /build
COPY requirements.txt .
RUN pip install --no-cache-dir --target=/install -r requirements.txt

FROM python:3.12-slim
WORKDIR /app
ENV PYTHONPATH=/install
COPY --from=builder /install /install
COPY app.py .
RUN useradd --system --uid 10001 --create-home appuser \
    && mkdir -p /var/log/api \
    && chown appuser:appuser /var/log/api
USER appuser
EXPOSE 8000
HEALTHCHECK --interval=10s --timeout=3s --retries=3 \
    CMD ["python", "-c", "import urllib.request; urllib.request.urlopen('http://localhost:8000/health', timeout=3)"]
CMD ["python", "app.py"]