const UserController = require('./user-controller');
const User = require('./user');

describe('UserController', () => {
  let controller;
  let user1, user2;

  beforeEach(() => {
    controller = new UserController();
    user1 = new User(1, 'Alice', 'alice@example.com');
    user2 = new User(2, 'Bob', 'bob@example.com');
  });

  // add() 
  test('add() should add a user not in the list', () => {
    expect(controller.getUsers()).not.toContain(user1);
    controller.add(user1);
    expect(controller.getUsers()).toContain(user1);
  });

  // remove() 
  test('remove() should do nothing if user is not in the list', () => {
    expect(controller.getUsers()).not.toContain(user2);
    controller.remove(user2); // no debe fallar
    expect(controller.getUsers().length).toBe(0);
  });

  // findByEmail()
  test('findByEmail() should return user if email exists', () => {
    controller.add(user1);
    const found = controller.findByEmail('alice@example.com');
    expect(found).toBe(user1);
  });

  // findByEmail() 
  test('findByEmail() should return undefined if email not found', () => {
    const found = controller.findByEmail('notfound@example.com');
    expect(found).toBeUndefined();
  });

  // findById() 
  test('findById() should return user if ID exists', () => {
    controller.add(user2);
    const found = controller.findById(2);
    expect(found).toBe(user2);
  });

  // findById() 
  test('findById() should return undefined if ID not found', () => {
    const found = controller.findById(999);
    expect(found).toBeUndefined();
  });
});
