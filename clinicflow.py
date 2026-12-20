"""ClinicFlow scheduling demo. Only synthetic case IDs are accepted."""
from typing import Literal
from fastapi import FastAPI, HTTPException
from pydantic import BaseModel, ConfigDict

app = FastAPI(title="ClinicFlow demo", description="Stateless simulation. No real bookings.")


class Request(BaseModel):
    model_config = ConfigDict(extra="forbid")
    case_id: Literal["CF-01", "CF-02", "CF-03"]
    approve_slot: str | None = None


WINDOWS = {"CF-01": ("Mon", 9, 11), "CF-02": ("Tue", 13, 17), "CF-03": ("Wed", 9, 11)}
CALENDAR = [("Mon", 9, False), ("Mon", 11, True), ("Tue", 14, True)]


@app.post("/schedule")
def schedule(request: Request):
    day, start, end = WINDOWS[request.case_id]
    free = [hour for weekday, hour, available in CALENDAR
            if available and weekday == day and start <= hour <= end]
    slot = f"{day} {min(free):02d}:00" if free else None
    if request.approve_slot is not None:
        if request.approve_slot != slot:
            raise HTTPException(409, "Please review the proposed slot again.")
        return {"status": "approved_in_demo", "slot": slot}
    return {"status": "review" if slot else "refer_to_coordinator", "slot": slot}
