import express from 'express';
import {
  getUserDetails,
  loginUser,
  logout,
  registerUser,
} from '../controllers/UserController.js';
const router = express.Router();

// 以下のAPIにはメソッド，ラウト，機能(controllersの下)が記載される
router.post('/register', registerUser);
router.post('/login', loginUser);
router.get('/user-details', getUserDetails);
router.post('/logout', logout);

export default router;
