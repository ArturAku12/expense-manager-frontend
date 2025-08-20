# Expense Manager Frontend

The front-end implementation of the . The app communicates with a backend API to create, update, search and summarize expenses. It uses standalone components and Angular signals for state management.

### Features

- **Expense list with pagination and filters** – browse expenses, page through results and filter by category or date. Expenses can be added, edited or deleted.
- **Add & edit expense form** - form with validation, category selection and tag parsing that supports both creating new entries and updating.
- **Search and filtering** - the user can search by description or filter by dates/categories.
- **Monthly summary** - shows total spending, budget usage and a category breakdown. Users can add their own budget for the purposes of calculation. Budget is passed through the front-end, although in further development of the app, the feature of user, with authentication, and associated budget would be handled on the back-end.
- **Notifications and error handling, load states** - HTTP errors and uncaught exceptions surface through a notification center. Loading is simulated. For this app, there is an artifical loading to demonstrate the loading spinner as well as a random error that occurs when fetching the data. These are features for demonstration and not bugs.

### Application Flow

1. **Home component** loads expenses on init and coordinates pagination, filters, search and interactions with the API.
2. **ExpenseList** displays data and emits events for pagination, filtering and editing. It opens **ExpenseForm** in a modal for adding or updating expenses.
3. **Summary** visualizes budget usage and category breakdown, including inline budget editing.
4. **ExpenseForm** validates input and emits create or update requests.
5. **ConnectionService** sends the requests to the backend API.
6. **ExpenseService** notifies the **Summary** component to refresh after changes and retrieves monthly summary data.

**Error handling**:

- **NotificationService**, `httpErrorInterceptor` and `GlobalErrorHandler` report errors to the **Notification** component.

### Running the app

- `ng serve` – run dev server at `http://localhost:4200/`
- `ng test` – run unit tests

## Reflections

### Development Process

##### What went well

- The general structure of the application was logical enough from the start, thus implementing the right components wasn't too difficult. For styling, whilst I would usually use some set of pre-defined components, I used AI to refine most of the styling. Emojis used for icons for ease of coding.
- The app is both phone and desktop friendly.
- Pagination works effectively.
- Ideas for some of the features were developed whilst developing, but with a solid foundational structure was easier to implement, so the iterative developmental process was interesting as I had the creative freedom to implement the features.

##### Difficult aspects

- As I aimed to have a comprehensive approach to error handling, I feel the approach taken could be simplified and also abstracted more to make future development easier as well as provide more intutitive errors for the user (similar situation on the back-end)
- With an update to Angular 20, some of the vestiges of pre-Angular approaches are still present, which won't affect the code performance, but could be improved for coherence and readability (@for loops, etc.)

### Future Coding Improvements

- User authentication and accounts
- Persistent storage & offline mode
- Export expenses (CSV/Excel) and further analytics of expenses
- Expanded unit, integration and e2e testing
- Caching and performance optimizations
- CI/CD implementation
- As the app gets bigger and more complex, use of a state management system such as NgRx would be beneficial.

### Future ideas

- Integration with Apple Pay/Bank app in order to automatically aggregate the data, thus user does not have to enter every expense
- Implementation of more types of expenses/payment, such as salary inputs/transfers/gifts from friends
- Introduce notifications of costs that occur every week/month, as well as payment obligations to others such as contacts.
- Ultimately, if given enough data, provide a feature to predict future expenses for the month or implement recommendations in expense patterns.
