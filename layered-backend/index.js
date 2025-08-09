const express = require('express');
var cors = require('cors')
// const sequelize = require('./config/database');
const userRoutes = require('./routes/userRoutes');

const app = express();
app.use(express.json());
app.use(cors())

app.use('/api/users', userRoutes);

const PORT = process.env.PORT || 3000;

// sequelize.sync({ force: true }).then(() => {
//   console.log('Database synced');
//   app.listen(PORT, () => {
//     console.log(`Server running on port ${PORT}`);
//   });
// }).catch((error) => {
//   console.error('Unable to sync database:', error);
// });


app.listen(PORT,()=>{
    console.log("server running on port ",PORT);
})