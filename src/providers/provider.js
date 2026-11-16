
export const getCustomers = () => {
    return fetch('http://localhost:3000/customers')
        .then(resp => resp.json())

}

export const getAddresses = () => {
    return fetch('http://localhost:3000/addresses')
        .then(resp => resp.json())
}

export const getReworks = () => {
    return fetch('http://localhost:3000/reworks')
        .then(resp => resp.json())
}

export const addRework = (newRework) => {
    return fetch('http://localhost:3000/reworks', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newRework)
    })
        .then(resp => resp.json())
}

export const addCustomer = (newCustomer) => {
    return fetch('http://localhost:3000/customers', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newCustomer)
    })
        .then(resp => resp.json())
}

export const addAddress = (newAddress) => {
    return fetch('http://localhost:3000/addresses', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newAddress)
    })
        .then(resp => resp.json())
}