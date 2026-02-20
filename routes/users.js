import express from 'express';
const router = express.Router();

router.get('/', (req, res) => {
    res.json({ message: 'Users', description: 'This is for the Users only' });
});


router.get('/friends', (req, res) => {
    res.json({ message: 'Users Friends', description: 'This is for the users friends' });
});


router.get('/profile', (req, res) => {
    res.json({ message: 'Users Profile', description: 'This is for the users profile' });
});
export default router