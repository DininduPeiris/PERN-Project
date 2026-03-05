import { NextFunction, Request, Response } from "express";
import { handleResponse } from "../helpers/response.helper.js";
import { userService } from "../services/user-service.js";
import { UserRequestDto } from "../types/interfaces/requests/user-dto.js";
import { UserResponseDto } from "../types/interfaces/responses/user-dto.js";

class UserController {
  public getAllUsers = async (
    req: Request,
    res: Response<UserResponseDto[]>,
    next: NextFunction,
  ) => {
    try {
      const users = await userService.getAllUsers();
      handleResponse(res, 200, "Users fetched successfully", users);
    } catch (error) {
      next(error);
    }
  };

  public getUserById = async (
    req: Request,
    res: Response<UserResponseDto>,
    next: NextFunction,
  ) => {
    try {
      const user = await userService.getUserById(Number(req.params.id));
      if (!user) return handleResponse(res, 404, "User not found");
      handleResponse(res, 200, "User fetched successfully", user);
    } catch (error) {
      next(error);
    }
  };

  public createUser = async (
    req: Request,
    res: Response<UserResponseDto>,
    next: NextFunction,
  ) => {
    const request: UserRequestDto = req.body;
    try {
      const newUser = await userService.createUser(request);
      handleResponse(res, 200, "User created successfully", newUser);
    } catch (error) {
      next(error);
    }
  };

  public updateUser = async (
    req: Request,
    res: Response<UserResponseDto>,
    next: NextFunction,
  ) => {
    const request: UserRequestDto = req.body;
    try {
      const updatedUser = await userService.updateUser(
        Number(req.params.id),
        request,
      );
      if (!updatedUser) return handleResponse(res, 404, "User not found");
      handleResponse(res, 200, "User updated successfully", updatedUser);
    } catch (error) {
      next(error);
    }
  };

  public deleteUser = async (
    req: Request,
    res: Response<UserResponseDto>,
    next: NextFunction,
  ) => {
    try {
      const deletedUser = await userService.deleteUser(Number(req.params.id));
      if (!deletedUser) return handleResponse(res, 404, "User not found");
      handleResponse(res, 200, "User deleted successfully", deletedUser);
    } catch (error) {
      next(error);
    }
  };
}

export const userController = new UserController();
