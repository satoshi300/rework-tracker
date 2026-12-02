const apiCustomers = 'http://localhost:3000/customers';
const apiAddresses = 'http://localhost:3000/addresses';
const apiReworks = 'http://localhost:3000/reworks';

export const getCustomers = () => {
    return fetch(apiCustomers)
        .then(resp => resp.json())

}

export const getAddresses = () => {
    return fetch(apiAddresses)
        .then(resp => resp.json())
}

export const isSetAddress = (street, postcode, suburb) => {
    return fetch(`${apiAddresses}?streetAddress=${encodeURIComponent(street)}&postcode=${encodeURIComponent(postcode)}&suburb=${encodeURIComponent(suburb)}`)
        .then(resp => resp.json())
        .then(data => data.length > 0 ? data[0].id : false)
}

export const isSetCustomer = (name) => {
    return fetch(`${apiCustomers}?name=${encodeURIComponent(name)}`)
        .then(resp => resp.json())
        .then(data => data.length > 0 ? data[0].id : false)
}

export const getReworks = () => {
    return fetch(apiReworks)
        .then(resp => resp.json())
}

export const isSetRework = (jobNumber) => {
    return fetch(`${apiReworks}?jobNumber=${jobNumber}`)
        .then(resp => resp.json())
        .then(data => data.length > 0 ? true : false)
}

export const addRework = (newRework) => {
    return fetch(apiReworks, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newRework)
    })
        .then(resp => resp.json())
}

export const addCustomer = (newCustomer) => {
    return fetch(apiCustomers, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newCustomer)
    })
        .then(resp => resp.json())
}

export const addAddress = (newAddress) => {
    return fetch(apiAddresses, {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(newAddress)
    })
        .then(resp => resp.json())
}

export const deleteCustomer = (id) => {
    return fetch(`${apiCustomers}/${id}`, {
        method: 'DELETE',
    })
        .then(resp => {
            if (!resp.ok) {
                throw new Error(`HTTP error! Status: ${resp.status}`)
            }
        })
}

export const updateCustomer = (id, updatedCustomer) => {
    return fetch(`${apiCustomers}/${id}`, {
        method: 'PATCH', headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedCustomer)
    })
        .then(resp => resp.json())
}

export const updateRework = (id, updatedRework) => {
    return fetch(`${apiReworks}/${id}`, {
        method: 'PATCH', headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify(updatedRework)
    })
        .then(resp => resp.json())
}

export const deleteRework = (id) => {
    return fetch(`${apiReworks}/${id}`, {
        method: 'DELETE',
    })
        .then(resp => {
            if (!resp.ok) {
                throw new Error(`HTTP error! Status: ${resp.status}`)
            }
        })
}