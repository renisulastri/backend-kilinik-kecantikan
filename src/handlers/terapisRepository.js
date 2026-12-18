
const prisma = require('../db');

const findAll = () => {
  return prisma.terapis.findMany({
    orderBy: { id: 'desc' },
  });
};

const findById = (id) => {
  return prisma.terapis.findUnique({
    where: { id: Number(id) },
  });
};

const create = (data) => {
  return prisma.terapis.create({ data });
};

const update = (id, data) => {
  return prisma.terapis.update({
    where: { id: Number(id) },
    data,
  });
};

const remove = (id) => {
  return prisma.terapis.delete({
    where: { id: Number(id) },
  });
};

module.exports = {
  findAll,
  findById,
  create,
  update,
  remove,
};
