	Feature: Login functionality with multiple users

	  Scenario Outline: Successful login with valid credentials from CSV
	    Given I am on the login page
	    When I login with user from CSV row <row>
	    Then I should be redirected to the dashboard

	  Examples:
	    | row |
	    | 0   |
	    | 1   |
	    | 2   |
	    | 3   |
	    | 4   |
	    | 5   |
	    | 6   |
	    | 7   |
	    | 8   |
	    | 9   |
	    | 10  |
	    | 11  |
