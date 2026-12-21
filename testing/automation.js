const { Builder, By, until, Key } = require("selenium-webdriver");
const assert = require("assert");

describe("Login & Add User Automation", function () {
  this.timeout(90000);

  let driver;

  // Membuka browser sebelum setiap test
  beforeEach(async function () {
    driver = await new Builder().forBrowser("chrome").build();

    await driver.get("https://belajar-bareng.onrender.com/");
  });

  // Menutup browser setelah setiap test
  afterEach(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  // POSITIVE TEST CASE (LOGIN)

  it("Positive Test Case: Successful login with valid credentials", async function () {
    // Isi username dan password
    await driver.findElement(By.id("username")).sendKeys("belajarbareng");
    await driver.findElement(By.id("password")).sendKeys("belajarbareng");
    await driver.findElement(By.id("sign-in-submit")).click();

    await driver.sleep(2000); // Tunggu selama 2 detik sebelum melakukan assert

    let listUsers = await driver.findElement(By.id("list-users-title")).getText();
    assert.strictEqual(listUsers, "List Users", "Wrong title after login with valid credentials");
  });

  // NEGATIVE TEST CASES (LOGIN)
  it("Negative Test Case: Unsuccessful login with invalid credentials", async function () {
    // Isi username dan password yang salah
    await driver.findElement(By.id("username")).sendKeys("belajarbareng");
    await driver.findElement(By.id("password")).sendKeys("invalidpass");
    await driver.findElement(By.id("sign-in-submit")).click();

    await driver.sleep(2000); // Tunggu selama 2 detik sebelum melakukan assert

    let errorMessage = await driver.findElement(By.css("[data-testid='toast-content']")).getText();
    assert.strictEqual(errorMessage, "Invalid username or password!", "Error message should be displayed for invalid credentials");
  });

  // POSITIVE TEST CASE (ADD USER)
  it("Positive Test Case: Add User with valid data", async function () {
    // Login terlebih dahulu
    await driver.findElement(By.id("username")).sendKeys("belajarbareng");
    await driver.findElement(By.id("password")).sendKeys("belajarbareng");
    await driver.findElement(By.id("sign-in-submit")).click();

    await driver.sleep(1000); // Tunggu selama 1 detik sebelum melanjutkan

    // Klik tombol "Add User"
    await driver.findElement(By.id("add-user-button")).click();

    await driver.sleep(1000); // Tunggu selama 1 detik sebelum melanjutkan

    // Generate random username
    let randomString = Math.random().toString(36).substring(2, 8);
    let username = `belajars${randomString}`;

    // Isi form Add User dengan data valid
    await driver.findElement(By.id("add-username")).sendKeys(username);
    await driver.findElement(By.id("add-user-age")).sendKeys("30");
    await driver.findElement(By.id("submit-new-user")).click();
    username = await driver.findElement(By.id("add-username")).getAttribute("value");

    await driver.sleep(2000); // Tunggu selama 2 detik sebelum melakukan assert

    let successMessage = await driver.findElement(By.css("[data-testid='toast-content']")).getText();
    assert.strictEqual(successMessage, `User successfully added, Hi ${username}!`, "Success message should be displayed after adding user");
  });

  // NEGATIVE TEST CASE (ADD USER)
  it("Negative Test Case: Add User with existing data", async function () {
    // Login terlebih dahulu
    await driver.findElement(By.id("username")).sendKeys("belajarbareng");
    await driver.findElement(By.id("password")).sendKeys("belajarbareng");
    await driver.findElement(By.id("sign-in-submit")).click();

    await driver.sleep(1000); // Tunggu selama 1 detik sebelum melanjutkan

    // Klik tombol "Add User"
    await driver.findElement(By.id("add-user-button")).click();

    await driver.sleep(1000); // Tunggu selama 1 detik sebelum melanjutkan

    // Isi form Add User dengan data yang sudah ada
    await driver.findElement(By.id("add-username")).sendKeys("Ridhwan");
    await driver.findElement(By.id("add-user-age")).sendKeys("30");
    await driver.findElement(By.id("submit-new-user")).click();
    let username = await driver.findElement(By.id("add-username")).getAttribute("value");

    await driver.sleep(2000); // Tunggu selama 2 detik sebelum melakukan assert

    let errorMessage = await driver.findElement(By.css("[data-testid='toast-content']")).getText();
    assert.strictEqual(errorMessage, `Username "${username}" already exists!`, "Error message should be displayed for existing user");
  });
}); // Kurung describe
