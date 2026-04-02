from fastapi import FastAPI, Depends, HTTPException;
from sqlalchemy.orm import Session
import models, schemas, crud
from database import engine, SessionLocal
from fastapi.middleware.cors import CORSMiddleware

models.Base.metadata.create_all(bind=engine)

app = FastAPI()

#  uske baad CORS middleware add karo
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)



# DB DEPENDENCY
def get_db():
    db = SessionLocal()
    try:
        yield db
    finally:
        db.close()

# create (insert) user into db

@app.post("/users")
def create_user(user: schemas.UserCreate, db: Session = Depends(get_db)):
    return crud.create_user(db, user)

# Get All User

@app.get("/users")
def get_users(db: Session = Depends(get_db)):
    return crud.get_users(db)



# Get Single User

@app.get("/users/{user_id}")
def get_user(user_id: int, db: Session = Depends(get_db)):
  user =  crud.get_user(db,user_id)
  if not user:
      raise HTTPException(status_code=404, detail="user not found")
  return user

# update User
@app.put("/users/{user_id}")
def update_user(user_id: int, updated_user: schemas.UserCreate, db: Session = Depends(get_db)):
    user = crud.update_user(db, user_id, updated_user)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return user

# Delete User
@app.delete("/users/{user_id}")
def delete_user(user_id: int, db: Session = Depends(get_db)):
    user = crud.delete_user(db, user_id)
    if not user:
        raise HTTPException(status_code=404, detail="User not found")
    return {"message": "User deleted successfully"}