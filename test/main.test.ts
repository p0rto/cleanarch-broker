import axios from "axios";

test("Deve criar uma conta", async () => {
  const input = {
    name: "John Doe",
    email: "john.doe@gmail.com",
    document: "97456321558",
    password: "asdQWE123",
  };
  const responseSignup = await axios.post(
    "http://localhost:3000/signup",
    input
  );
  expect(responseSignup.status).toBe(200);
  const outputSignup = responseSignup.data;
  expect(outputSignup.accountId).toBeDefined();
  const responseGetAccount = await axios.get(
    `http://localhost:3000/accounts/${outputSignup.accountId}`
  );
  expect(responseGetAccount.status).toBe(200);
  const outputGetAccount = responseGetAccount.data;
  expect(outputGetAccount.account_id).toBe(outputSignup.accountId);
  expect(outputGetAccount.name).toBe(input.name);
  expect(outputGetAccount.email).toBe(input.email);
  expect(outputGetAccount.document).toBe(input.document);
  expect(outputGetAccount.password).toBe(input.password);
});

test("Não deve criar uma conta sem nome e sobrenome", async () => {
  const input = {
    name: "John",
    email: "john.doe@gmail.com",
    document: "97456321558",
    password: "asdQWE123",
  };

  await expect(
    axios.post("http://localhost:3000/signup", input)
  ).rejects.toMatchObject({
    response: {
      status: 500,
    },
  });
});

test("Não deve criar uma conta com um e-mail inválido", async () => {
  const input = {
    name: "John Doe",
    email: "john.doe@gmail",
    document: "97456321558",
    password: "asdQWE123",
  };

  await expect(
    axios.post("http://localhost:3000/signup", input)
  ).rejects.toMatchObject({
    response: {
      status: 500,
    },
  });
});

test("Não deve criar uma conta com um e-mail que já está sendo utilizado", async () => {
  const input = {
    name: "John Doe 2",
    email: "john.doe2@gmail.com",
    document: "97456321558",
    password: "asdQWE123",
  };

  await axios.post("http://localhost:3000/signup", input);

  await expect(
    axios.post("http://localhost:3000/signup", input)
  ).rejects.toMatchObject({
    response: {
      status: 500,
    },
  });
});

test("Não deve criar uma conta com um CPF inválido", async () => {
  const input = {
    name: "John Doe 3",
    email: "john.doe3@gmail.com",
    document: "00000000000",
    password: "asdQWE123",
  };

  await expect(
    axios.post("http://localhost:3000/signup", input)
  ).rejects.toMatchObject({
    response: {
      status: 500,
    },
  });
});

test("Não deve criar uma conta com uma senha inválida", async () => {
  const input = {
    name: "John Doe 3",
    email: "john.doe3@gmail.com",
    document: "97456321558",
    password: "asdaaa123",
  };

  await expect(
    axios.post("http://localhost:3000/signup", input)
  ).rejects.toMatchObject({
    response: {
      status: 500,
    },
  });
});
