import * as express from 'express';
import UserController from './user/user.controller';
import PropertyController from './property/property.controller';

class InitControllers {
  public path = '';
  public router = express.Router();
  constructor() {
    new UserController('/user', this.router);
    new PropertyController('/property', this.router);
  }
}

export default InitControllers;
