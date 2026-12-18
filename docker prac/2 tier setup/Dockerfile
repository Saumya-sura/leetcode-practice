FROM python:3.12-slim

WORKDIR /app

ENV APP_ENV=development

RUN pip install --no-cache-dir Flask

RUN useradd --create-home --shell /usr/sbin/nologin appuser \
    && chown appuser:appuser /app

COPY --chown=appuser:appuser app.py .

USER appuser

EXPOSE 5000

CMD ["python", "app.py"]
