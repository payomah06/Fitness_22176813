// Sample workout data. Swap the `image` URIs for local assets
// (e.g. require('../../assets/workouts/full-body.png')) if your
// submission needs to work fully offline.
export default [
  {
    id: '1',
    title: 'Full Body Burn',
    category: 'Gym',
    duration: '32 min',
    calories: '320 kcal',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=600&q=80',
    description:
      'A full-body strength circuit that hits legs, chest, back and core in one session. Great for building overall muscle endurance.',
    exercises: [
      { name: 'Bodyweight Squats', reps: '3 x 15' },
      { name: 'Push-ups', reps: '3 x 12' },
      { name: 'Bent-over Rows', reps: '3 x 12' },
      { name: 'Plank Hold', reps: '3 x 45s' },
    ],
  },
  {
    id: '2',
    title: 'Morning Flow Yoga',
    category: 'Yoga',
    duration: '20 min',
    calories: '110 kcal',
    level: 'Beginner',
    image: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=600&q=80',
    description:
      'A gentle sequence of sun salutations and stretches designed to wake up the body and improve flexibility before the day starts.',
    exercises: [
      { name: 'Sun Salutation A', reps: '5 rounds' },
      { name: 'Downward Dog', reps: '1 min hold' },
      { name: "Warrior II", reps: '30s each side' },
      { name: "Child's Pose", reps: '1 min' },
    ],
  },
  {
    id: '3',
    title: 'HIIT Cardio Blast',
    category: 'Cardio',
    duration: '25 min',
    calories: '280 kcal',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1594737625785-a6cbdabd333c?w=600&q=80',
    description:
      'High-intensity intervals that alternate short bursts of maximum effort with brief recovery periods to torch calories fast.',
    exercises: [
      { name: 'Jumping Jacks', reps: '40s on / 20s off' },
      { name: 'Mountain Climbers', reps: '40s on / 20s off' },
      { name: 'High Knees', reps: '40s on / 20s off' },
      { name: 'Burpees', reps: '40s on / 20s off' },
    ],
  },
  {
    id: '4',
    title: 'Upper Body Sculpt',
    category: 'Gym',
    duration: '28 min',
    calories: '240 kcal',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1581009137042-c552e485697a?w=600&q=80',
    description:
      'Targets shoulders, arms, chest and back with a mix of dumbbell and bodyweight moves to build definition and strength.',
    exercises: [
      { name: 'Dumbbell Press', reps: '3 x 12' },
      { name: 'Bicep Curls', reps: '3 x 12' },
      { name: 'Tricep Dips', reps: '3 x 12' },
      { name: 'Lateral Raises', reps: '3 x 15' },
    ],
  },
  {
    id: '5',
    title: 'Restorative Stretch',
    category: 'Yoga',
    duration: '15 min',
    calories: '70 kcal',
    level: 'Beginner',
    image: 'https://images.unsplash.com/photo-1518611012118-696072aa579a?w=600&q=80',
    description:
      'Slow, deep stretches that release tension in the hips, hamstrings and lower back. Perfect as a cool-down or rest-day session.',
    exercises: [
      { name: 'Seated Forward Fold', reps: '1 min' },
      { name: 'Pigeon Pose', reps: '1 min each side' },
      { name: 'Reclined Twist', reps: '30s each side' },
      { name: 'Legs Up the Wall', reps: '2 min' },
    ],
  },
  {
    id: '6',
    title: 'Core Crusher',
    category: 'Gym',
    duration: '18 min',
    calories: '160 kcal',
    level: 'Intermediate',
    image: 'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=600&q=80',
    description:
      'A focused ab and core session combining planks, twists and leg raises to build a stronger, more stable midsection.',
    exercises: [
      { name: 'Bicycle Crunches', reps: '3 x 20' },
      { name: 'Leg Raises', reps: '3 x 15' },
      { name: 'Russian Twists', reps: '3 x 20' },
      { name: 'Side Plank', reps: '3 x 30s each side' },
    ],
  },
  {
    id: '7',
    title: 'Power Run Intervals',
    category: 'Cardio',
    duration: '30 min',
    calories: '310 kcal',
    level: 'Advanced',
    image: 'https://images.unsplash.com/photo-1461896836934-ffe607ba8211?w=600&q=80',
    description:
      'Alternating sprint and jog intervals to boost speed, endurance and calorie burn. Best done outdoors or on a treadmill.',
    exercises: [
      { name: 'Sprint', reps: '1 min' },
      { name: 'Jog Recovery', reps: '2 min' },
      { name: 'Repeat x6', reps: '—' },
      { name: 'Cooldown Walk', reps: '5 min' },
    ],
  },
];
