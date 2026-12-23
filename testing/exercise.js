const { Builder, By, until, Key } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

describe("Login Automation", function () {
  this.timeout(90000);

  let driver;

  before(async function () {
    let options = new chrome.Options();

    options.setUserPreferences({
      "profile.password_manager_enabled": false,
      "profile.password_manager_leak_detection": false,
      credentials_enable_service: false,
    });

    driver = await new Builder().forBrowser("chrome").setChromeOptions(options).build();
  });

  beforeEach(async function () {
    await driver.get("https://katalon-demo-cura.herokuapp.com/");
    await driver.findElement(By.id("btn-make-appointment")).click();
  });

  afterEach(async function () {
    await driver.manage().deleteAllCookies();
    console.log("Test case selesai. Cookie dihapus.");
  });

  after(async function () {
    await driver.quit();
    console.log("Test selesai. Browser ditutup.");
  });

  // POSITIVE TEST CASE (LOGIN)
  it("Positive Test Case: Successful login with valid credentials", async function () {
    await driver.findElement(By.id("txt-username")).sendKeys("John Doe");
    await driver.findElement(By.id("txt-password")).sendKeys("ThisIsNotAPassword");
    await driver.findElement(By.id("btn-login")).click();

    await driver.sleep(1000);
    let title = await driver.findElement(By.css(".col-sm-12.text-center h2")).getText();
    assert.strictEqual(title, "Make Appointment");
  });

  // NEGATIVE TEST CASES (LOGIN)
  it("Negative Test Case: Unsuccessful login with invalid credentials", async function () {
    await driver.findElement(By.id("txt-username")).sendKeys("abcde");
    await driver.findElement(By.id("txt-password")).sendKeys("fghijk");
    await driver.findElement(By.id("btn-login")).click();

    await driver.sleep(1000);
    let errorMessage = await driver.findElement(By.css(".lead.text-danger")).getText();
    assert.strictEqual(errorMessage, "Login failed! Please ensure the username and password are valid.");
  });
});
