import React from 'react';

function CourseDetails() {
    const courses = [
        { id: 301, name: 'Full-Stack Web Development', duration: '12 weeks' },
        { id: 302, name: 'Cloud Computing with AWS', duration: '8 weeks' },
        { id: 303, name: 'Java Programming Foundations', duration: '6 weeks' }
    ];

    return (
        <div style={{ padding: '15px', border: '1px solid #ccc', borderRadius: '6px', backgroundColor: '#fdfdfd', textAlign: 'left' }}>
            <h3 style={{ marginTop: '0', color: '#0056b3' }}>Course Details</h3>
            <ul style={{ paddingLeft: '20px', margin: '0' }}>
                {courses.map(course => (
                    <li key={course.id}>
                        <b>{course.name}</b> — Duration: {course.duration} (ID: {course.id})
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default CourseDetails;
