
import {connect} from 'mongoose'
import { MONGODB_CLOUD_URI } from './config.js'

const dbConfig= () => {
            connect(MONGODB_CLOUD_URI)
            .then( conn => console.log(`MongoDB "${conn.connection.db.databaseName}" DB is connected!`))
            .catch( err => console.log('DB connection failed!.......' + err) )
}

export default dbConfig