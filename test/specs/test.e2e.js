import allureReporter from "@wdio/allure-reporter";
import ContactUsPage from "../pageobjects/contact-us.page.js"; // correct relative path

describe("webdriveruniversity - contact us page", function () {

    beforeEach(async () => {
        await ContactUsPage.open();
    });

    it("valid submission - submit all information", async function () {
        allureReporter.addFeature("Contact us Page - valid Submission");
        allureReporter.addDescription("Validate contact us page by submitting all data");
        allureReporter.addSeverity("critical");

        await ContactUsPage.submitForm(
            "Joe",
            "Blogs",
            "joe_blogs123@mail.com",
            "Hello how are you?"
        );

        await expect(ContactUsPage.successfulSubmissionHeader).toHaveText(
            "Thank You for your Message!"
        );
    });

    it("invalid submission - dont submit all information", async () => {
        allureReporter.addFeature("Contact us Page - invalid Submission");
        allureReporter.addDescription(
            "Validate contact us page by not submitting all data"
        );
        allureReporter.addSeverity("normal");

        await ContactUsPage.submitForm("Sarah", "Blogs", "", "Hello world!");

        await expect(ContactUsPage.unsuccessfulSubmissionHeader).toHaveTextContaining([
            "Error: all fields are required",
            "Error: Invalid email address",
        ]);
    });
});
