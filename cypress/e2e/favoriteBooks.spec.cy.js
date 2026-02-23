import { faker } from "@faker-js/faker";

let bookData;

beforeEach(() => {
  cy.viewport(
    Cypress.config("viewportWidth"),
    Cypress.config("viewportHeight")
  );
  cy.visit("/");
  cy.login("test@test.com", "test");

  // Генерация данных для книги
  bookData = {
    title: faker.company.catchPhraseAdjective(),
    description: faker.company.catchPhrase(),
    author: faker.name.fullName(),
  };
});

describe("Favorite Books Functionality", () => {
  it('should add a new book to favorites directly from creation form', () => {
    cy.createAndAddBookToFavorites(bookData);
    cy.visit("/favorites");
    cy.get(".card-title").should("contain", bookData.title);
  });

  it('should add an existing book to favorites from its details page', () => {
    cy.createNewBook(bookData);
    cy.contains(bookData.title)
      .should("be.visible")
      .within(() => cy.get(".card-footer > .btn").click({ force: true }));
    cy.visit("/favorites");
    cy.contains(bookData.title).should("be.visible");
  });

  it("should remove a book from favorites list", () => {
    cy.createAndAddBookToFavorites(bookData);
    cy.visit("/favorites");
    cy.contains(bookData.title)
      .should("be.visible")
      .within(() => {
        cy.get(".card-footer > .btn").click({ force: true });
      });
    cy.contains(bookData.title).should("not.exist");
  });
});
