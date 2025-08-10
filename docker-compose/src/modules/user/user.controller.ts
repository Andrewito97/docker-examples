import { Request, Response, Router } from 'express';
import { UserService } from './user.service.js';

export class UserController {
  private userService: UserService = new UserService();

  constructor(private router: Router) {
    this.router = router;
    this.initRoutes();
  }

  initRoutes() {
    this.router.get('/users', this.getUsers);
    this.router.get('/users/:id', this.getUserById);
    this.router.post('/users', this.createUser);
  }

  private getUsers = async (req: Request, res: Response) => {
    const users = await this.userService.getAllUsers();
    res.json(users);
  };

  private getUserById = async (req: Request, res: Response) => {
    const { id } = req.params;

    const user = await this.userService.getUserById(Number(id));

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json(user);
  };

  private createUser = async (req: Request, res: Response) => {
    const userData = req.body;

    const newUser = await this.userService.createUser(userData);
    res.status(201).json(newUser);
  };
}
