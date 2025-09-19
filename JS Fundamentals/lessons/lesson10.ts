var customerFirstName: string = 'John'
var customerLastName: string = 'Smith'
var customerAge: number = 25

// customerFirstName = 25 | type must be respected in TS

type Customer = {firstName: string, lastName: string, active: boolean}
var firstCustomer: Customer = {
    firstName: 'Mary',
    lastName: 'Smith',
    active: true
}