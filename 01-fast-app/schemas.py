from pydantic import BaseModel

class UserCreate(BaseModel):
    name : str
    email : str


class userResponse(UserCreate):
    id : int

    class config:
        orm_mode = True