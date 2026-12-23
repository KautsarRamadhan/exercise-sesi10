const { Builder, By, until, Key } = require("selenium-webdriver");
const assert = require("assert");

describe("Login Automation", function () {
  this.timeout(90000);

  let driver;

  before(async function () {
    driver = await new Builder().forBrowser("chrome").build();
  });

  beforeEach(async function () {
    await driver.get("https://belajar-bareng.onrender.com/");
    await driver.findElement(By.className("hint-toggle")).click();
    await driver.sleep(1000);
  });

  afterEach(async function () {
    await driver.get("https://belajar-bareng.onrender.com/");
  });

  after(async function () {
    await driver.quit();
    console.log("Test selesai. Browser ditutup.");
  });

  // POSITIVE TEST CASE (LOGIN)
  it("Positive Test Case: Successful login with valid credentials", async function () {
    await driver.findElement(By.id("username")).sendKeys("belajarbareng");
    await driver.findElement(By.id("password")).sendKeys("belajarbareng");
    await driver.findElement(By.id("sign-in-submit")).click();

    await driver.sleep(1000); // Nunggu selama 2 detik sebelum melakukan assert

    let listUsers = await driver.findElement(By.id("list-users-title")).getText();
    assert.strictEqual(listUsers, "List Users");
  });

  // NEGATIVE TEST CASES (LOGIN)
  it("Negative Test Case: Unsuccessful login with invalid password", async function () {
    await driver.findElement(By.id("username")).sendKeys("belajarbareng");
    await driver.findElement(By.id("password")).sendKeys("asdasdasd");
    await driver.findElement(By.id("sign-in-submit")).click();

    await driver.sleep(1000); // Nunggu selama 2 detik sebelum melakukan assert

    let errorMessage = await driver.findElement(By.css("[data-testid='toast-content']")).getText();
    assert.strictEqual(errorMessage, "Invalid username or password!");
  });

  it("Negative Test Case: Unsuccessful login with invalid username", async function () {
    await driver.findElement(By.id("username")).sendKeys("asdasdasd");
    await driver.findElement(By.id("password")).sendKeys("belajarbareng");
    await driver.findElement(By.id("sign-in-submit")).click();

    await driver.sleep(1000); // Nunggu selama 2 detik sebelum melakukan assert

    let errorMessage = await driver.findElement(By.css("[data-testid='toast-content']")).getText();
    assert.strictEqual(errorMessage, "Invalid username or password!");
  });

  it("Negative Test Case: Unsuccessful login with empty username field", async function () {
    await driver.findElement(By.id("username")).sendKeys("");
    await driver.findElement(By.id("password")).sendKeys("belajarbareng");
    await driver.findElement(By.id("sign-in-submit")).click();

    await driver.sleep(1000); // Nunggu selama 2 detik sebelum melakukan assert

    let username = await driver.findElement(By.id("username"));
    let errorMessage = await driver.executeScript("return arguments[0].validationMessage;", username);
    assert.strictEqual(errorMessage, "Please fill out this field.");
  });

  it("Negative Test Case: Unsuccessful login with empty both fields", async function () {
    await driver.findElement(By.id("username")).sendKeys("");
    await driver.findElement(By.id("password")).sendKeys("");
    await driver.findElement(By.id("sign-in-submit")).click();

    await driver.sleep(1000); // Nunggu selama 2 detik sebelum melakukan assert

    let username = await driver.findElement(By.id("username"));
    let errorMessage = await driver.executeScript("return arguments[0].validationMessage;", username);
    assert.strictEqual(errorMessage, "Please fill out this field.");
  });
}); // Kurung describe
