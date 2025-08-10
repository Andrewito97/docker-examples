import { Router } from 'express';
import { UserController } from './modules/user/user.controller.js';

const router = Router();

router.get('/', (req, res) => {
  res.json({ message: 'Hello World!' });
});

new UserController(router);

router.get('*', (req, res) => {
  res.json({ message: 'Not Found' });
});

export { router };
