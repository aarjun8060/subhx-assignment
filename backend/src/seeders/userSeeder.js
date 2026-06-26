/**
 * seeders/userSeeder.js
 * @description :: User seeder with dummy data
 */

import { User } from "../models/user.model.js";
import { USER_TYPES } from "../constants.js";
import { dbServiceCreate } from "../db/dbServices.js";

export const seedUsers = async () => {
  try {
    // Clear existing users
    await User.deleteMany({});

    const usersData = [
      {
        name: "John Doe",
        email: "john.doe@example.com",
        password: "password123",
        userType: USER_TYPES.User,
        avatar: "https://via.placeholder.com/150/0000FF/808080?text=JD",
      },
      {
        name: "Jane Smith",
        email: "jane.smith@example.com",
        password: "password123",
        userType: USER_TYPES.User,
        avatar: "https://via.placeholder.com/150/FF0000/808080?text=JS",
      },
      {
        name: "Mike Johnson",
        email: "mike.johnson@example.com",
        password: "password123",
        userType: USER_TYPES.User,
        avatar: "https://via.placeholder.com/150/00FF00/808080?text=MJ",
      },
      {
        name: "Sarah Wilson",
        email: "sarah.wilson@example.com",
        password: "password123",
        userType: USER_TYPES.User,
        avatar: "https://via.placeholder.com/150/FFFF00/808080?text=SW",
      },
      {
        name: "Admin User",
        email: "admin@example.com",
        password: "admin123",
        userType: USER_TYPES.ADMIN,
        avatar: "https://via.placeholder.com/150/FF00FF/808080?text=AD",
      },
      {
        name: "Project Manager",
        email: "manager@example.com",
        password: "manager123",
        userType: USER_TYPES.MANAGER,
        avatar: "https://via.placeholder.com/150/00FFFF/808080?text=PM",
      },
    ];

    const users = [];
    for (const user of usersData) {
      console.log("user", user);
      const result = await dbServiceCreate(User, user);
      console.log("result", result);
      users.push(result);
    }

    return users;
  } catch (error) {
    console.error("❌ Error seeding users:", error);
    throw error;
  }
};
