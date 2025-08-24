let events = [];

const generateId = (function() {
    let id = 0;
    return function() {
        return ++id;
    };
})();

document.getElementById('eventForm').addEventListener('submit', function(e) {
    e.preventDefault();
    
    document.getElementById('titleError').textContent = '';
    document.getElementById('dateError').textContent = '';
    document.getElementById('timeError').textContent = '';
    
    const title = document.getElementById('eventTitle').value.trim();
    const date = document.getElementById('eventDate').value;
    const time = document.getElementById('eventTime').value;
    
    let isValid = true;
    

    if (title === '') {
        document.getElementById('titleError').textContent = 'Please enter an event title';
        isValid = false;
    }
    
    if (date === '') {
        document.getElementById('dateError').textContent = 'Please select a date';
        isValid = false;
    } else {
        const selectedDate = new Date(date);
        const today = new Date();
        today.setHours(0, 0, 0, 0);
        
        if (selectedDate < today) {
            document.getElementById('dateError').textContent = 'Cannot schedule events in the past';
            isValid = false;
        }
    }
    
    if (time === '') {
        document.getElementById('timeError').textContent = 'Please select a time';
        isValid = false;
    }
    
    if (isValid) {
        const newEvent = {
            id: generateId(),
            title: title,
            date: date,
            time: time
        };
        
        events.push(newEvent);
        alert('Event "' + title + '" added successfully!');

        document.getElementById('eventForm').reset();
        
        displayAllEvents();
        displayTodayEvents();

        setupEventAlert(newEvent);
    }
});

function displayAllEvents() {
    const container = document.getElementById('eventsContainer');
    
    if (events.length === 0) {
        container.innerHTML = '<p class="no-events">No events scheduled yet! Add one above.</p>';
        return;
    }
    
    let html = '';
    events.forEach(function(event) {
        const eventDate = new Date(event.date);
        const formattedDate = eventDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        html += `
            <div class="event-item">
                <div class="event-title">${event.title}</div>
                <div class="event-date-time">📅 ${formattedDate} at ⏰ ${event.time}</div>
                <div class="event-id">ID: ${event.id}</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function filterEventsByDate() {
    const filterDate = document.getElementById('filterDate').value;
    
    if (filterDate === '') {
        alert('Please select a date to filter events');
        return;
    }
    
    const filteredEvents = events.filter(function(event) {
        return event.date === filterDate;
    });
    
    const container = document.getElementById('eventsContainer');
    
    if (filteredEvents.length === 0) {
        container.innerHTML = '<p class="no-events">No events scheduled for this date.</p>';
        return;
    }
    
    let html = '';
    filteredEvents.forEach(function(event) {
        const eventDate = new Date(event.date);
        const formattedDate = eventDate.toLocaleDateString('en-US', {
            weekday: 'long',
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
        
        html += `
            <div class="event-item">
                <div class="event-title">${event.title}</div>
                <div class="event-date-time">📅 ${formattedDate} at ⏰ ${event.time}</div>
                <div class="event-id">ID: ${event.id}</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function showAllEvents() {
    displayAllEvents();
}

function displayTodayEvents() {
    const today = new Date();
    const todayString = today.getFullYear() + '-' + 
                       String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                       String(today.getDate()).padStart(2, '0');
    
    const todayEvents = events.filter(function(event) {
        return event.date === todayString;
    });
    
    const container = document.getElementById('todayEvents');
    
    if (todayEvents.length === 0) {
        container.innerHTML = '<p class="no-events">No events for today.</p>';
        return;
    }
    
    let html = '';
    todayEvents.forEach(function(event) {
        html += `
            <div class="event-item">
                <div class="event-title">${event.title}</div>
                <div class="event-date-time">⏰ Today at ${event.time}</div>
                <div class="event-id">ID: ${event.id}</div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function setupEventAlert(event) {
    const eventDate = new Date(event.date + 'T' + event.time);
    const now = new Date();
    const timeDiff = eventDate.getTime() - now.getTime();
    
    if (timeDiff > 0 && timeDiff <= 24 * 60 * 60 * 1000) {
        setTimeout(function() {
            alert('🔔 Reminder: Your event "' + event.title + '" is starting now!');
        }, timeDiff);
        
        if (timeDiff > 10 * 60 * 1000) {
            setTimeout(function() {
                alert('⚠️ Reminder: Your event "' + event.title + '" starts in 10 minutes!');
            }, timeDiff - (10 * 60 * 1000));
        }
    }
}

document.addEventListener('DOMContentLoaded', function() {
    displayAllEvents();
    displayTodayEvents();
    
    const today = new Date();
    const todayString = today.getFullYear() + '-' + 
                       String(today.getMonth() + 1).padStart(2, '0') + '-' + 
                       String(today.getDate()).padStart(2, '0');
    document.getElementById('filterDate').value = todayString;
    
    console.log('Calendar loaded! Ready to schedule events.');
});