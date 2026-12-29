import mongoose from 'mongoose'
export default function connect() {
  return mongoose.connect(process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017', {
    dbName: 'CampusLostFoundDB', serverSelectionTimeoutMS: 8000
  })
}
