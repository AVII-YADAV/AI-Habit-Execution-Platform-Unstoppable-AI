import time
import uuid
from starlette.middleware.base import BaseHTTPMiddleware
from fastapi import Request
from loguru import logger

class LoggingMiddleware(BaseHTTPMiddleware):
    async def dispatch(self, request: Request, call_next):
        request_id = str(uuid.uuid4())
        logger.info(f"Incoming request: {request.method} {request.url.path} (ID: {request_id})")
        start_time = time.time()
        
        try:
            response = await call_next(request)
            process_time = time.time() - start_time
            logger.info(f"Completed request (ID: {request_id}) with status {response.status_code} in {process_time:.4f}s")
            return response
        except Exception as e:
            process_time = time.time() - start_time
            logger.error(f"Failed request (ID: {request_id}) in {process_time:.4f}s: {str(e)}")
            raise e
