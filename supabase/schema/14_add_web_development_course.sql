BEGIN;

INSERT INTO public.courses (
    id,
    course_code,
    title,
    description,
    duration,
    fee,
    learning_format,
    key_features,
    skills_developed,
    curriculum,
    target_audience,
    is_featured
)
VALUES (
    '5fb7a516-bdc3-467d-8fe1-22cc87c3a9d8',
    'WEBDEV-6M',
    'Web Development Course',
    'A 6-month beginner-friendly frontend course covering HTML, CSS, JavaScript, and responsive design. Total course fee: INR 9499.',
    '6 Months',
    9499,
    'Offline',
    ARRAY[
        'Beginner-friendly frontend web development',
        'HTML, CSS, JavaScript, and responsive design'
    ],
    ARRAY[
        'HTML',
        'CSS',
        'JavaScript',
        'Responsive Web Design'
    ],
    jsonb_build_array(
        jsonb_build_object(
            'title', 'HTML Foundations',
            'desc', 'Learn HTML as a foundation for frontend web development.',
            'topics', jsonb_build_array('HTML')
        ),
        jsonb_build_object(
            'title', 'CSS and Page Styling',
            'desc', 'Learn CSS for styling frontend web pages.',
            'topics', jsonb_build_array('CSS')
        ),
        jsonb_build_object(
            'title', 'JavaScript Foundations',
            'desc', 'Learn JavaScript as part of frontend web development.',
            'topics', jsonb_build_array('JavaScript')
        ),
        jsonb_build_object(
            'title', 'Responsive Web Design',
            'desc', 'Learn responsive design for frontend web pages.',
            'topics', jsonb_build_array('Responsive design')
        )
    ),
    'Beginners; no prior coding experience required',
    false
)
ON CONFLICT (id) DO NOTHING;

COMMIT;
