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
    'a1c7d9e3-48b2-4f6c-9a05-2e7b6d3c8f10',
    'AGENTICAI-4M',
    'Agentic AI Course',
    'A 4-month course covering Agentic AI fundamentals, agents and tool use, workflows and automation, evaluation, and safety. Total course fee: INR 8999.',
    '4 Months',
    8999,
    'Offline',
    ARRAY[
        'Agentic AI fundamentals',
        'Agents and tool use',
        'Workflows and automation',
        'Evaluation and safety'
    ],
    ARRAY[
        'Agentic AI fundamentals',
        'Agents and tool use',
        'Workflows and automation',
        'Evaluation and safety'
    ],
    jsonb_build_array(
        jsonb_build_object(
            'title', 'Agentic AI Fundamentals',
            'desc', 'Introduction to the fundamentals of Agentic AI.',
            'topics', jsonb_build_array('Agentic AI fundamentals')
        ),
        jsonb_build_object(
            'title', 'Agents and Tool Use',
            'desc', 'Explore AI agents and how they use tools.',
            'topics', jsonb_build_array('Agents', 'Tool use')
        ),
        jsonb_build_object(
            'title', 'Workflows and Automation',
            'desc', 'Learn about workflows and automation in Agentic AI.',
            'topics', jsonb_build_array('Workflows', 'Automation')
        ),
        jsonb_build_object(
            'title', 'Evaluation and Safety',
            'desc', 'Explore evaluation and safety considerations for Agentic AI.',
            'topics', jsonb_build_array('Evaluation', 'Safety')
        )
    ),
    'Contact institute to confirm eligibility',
    false
)
ON CONFLICT (id) DO NOTHING;

COMMIT;
