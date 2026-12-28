
// DineSpot Mock API

// Simulate a network delay between 600 and 1200 ms

function simulateDelay(callback) {

    const delay = Math.floor(Math.random() * 601) + 600;

    setTimeout(callback, delay);
}


// Handle mock API requests

function mockRequest(operation) {

    return new Promise((resolve, reject) => {

        simulateDelay(() => {

            const errorCheckbox =
                document.getElementById("simulate-error");

            if (errorCheckbox && errorCheckbox.checked) {

                errorCheckbox.checked = false;

                reject(new Error("Simulated server error"));

                return;
            }

            try {

                const result = operation();

                resolve(result);

            } catch (error) {

                reject(error);
            }

        });

    });
}


// Retrieve restaurant menu

function getMenu() {

    return mockRequest(() => {

        return menuItems.map(item => ({ ...item }));

    });
}


// Retrieve restaurant tables

function getTables() {

    return mockRequest(() => {

        return restaurantTables.map(table => ({ ...table }));

    });
}


// Generate a unique reservation code

function generateReservationCode() {

    let code;

    do {

        const number =
            Math.floor(1000 + Math.random() * 9000);

        code = `DS-${number}`;

    } while (
        reservations.some(
            reservation => reservation.code === code
        )
    );

    return code;
}


// Create a new reservation

function reserveTable(bookingDetails) {

    return mockRequest(() => {

        const newReservation = {

            ...bookingDetails,

            code: generateReservationCode(),

            status: "Confirmed"

        };

        reservations.push(newReservation);

        return { ...newReservation };

    });
}


// Cancel an existing reservation

function cancelReservation(code) {

    return mockRequest(() => {

        const reservation = reservations.find(
            item => item.code === code
        );

        if (!reservation) {

            throw new Error("Reservation not found");

        }

        if (reservation.status === "Cancelled") {

            throw new Error("Reservation already cancelled");

        }

        reservation.status = "Cancelled";

        return { ...reservation };

    });
}
