const { PrismaClient } = require("@prisma/client");
const prisma = new PrismaClient();

const createUser = async (req, res, next) => {
  try {
    const { name, email, age } = req.body;

    if (!name || !email || age === undefined) {
      return res.status(400).json("name, email and age are required");
    }

    if (typeof age !== "number" || age < 0) {
      return res.status(400).json("age must be a non-negative number");
    }

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing) {
      return res.status(409).json("email already exists");
    }

    const user = await prisma.user.create({
      data: { name, email, age },
    });

    res.status(201).json(user);
  } catch (err) {
    next(err);
  }
};

const getAllUsers = async (req, res, next) => {
  try {
    const users = await prisma.user.findMany();
    res.status(200).json(users);
  } catch (err) {
    next(err);
  }
};

const getUserById = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json("invalid user id");
    }

    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      return res.status(404).json("user not found");
    }

    res.status(200).json(user);
  } catch (err) {
    next(err);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json("invalid user id");
    }

    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      return res.status(404).json("user not found");
    }

    if (req.body.age !== undefined && (typeof req.body.age !== "number" || req.body.age < 0)) {
      return res.status(400).json("age must be a non-negative number");
    }

    if (req.body.email) {
      const existing = await prisma.user.findUnique({
        where: { email: req.body.email },
      });
      if (existing && existing.id !== id) {
        return res.status(409).json("email already exists");
      }
    }

    const updated = await prisma.user.update({
      where: { id },
      data: req.body,
    });

    res.status(200).json(updated);
  } catch (err) {
    next(err);
  }
};

const deleteUser = async (req, res, next) => {
  try {
    const id = parseInt(req.params.id);

    if (isNaN(id)) {
      return res.status(400).json("invalid user id");
    }

    const user = await prisma.user.findUnique({ where: { id } });

    if (!user) {
      return res.status(404).json("user not found");
    }

    await prisma.user.delete({ where: { id } });

    res.status(200).json("user deleted successfully");
  } catch (err) {
    next(err);
  }
};

module.exports = {
  createUser,
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
};
