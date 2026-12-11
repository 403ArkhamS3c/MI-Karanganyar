"""Endpoint health check untuk monitoring & Docker healthcheck."""

from django.http import JsonResponse


def health_check(request):
    """GET /health/ -> {"status": "ok"}"""
    return JsonResponse({"status": "ok"})
