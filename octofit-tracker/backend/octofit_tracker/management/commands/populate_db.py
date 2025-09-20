from django.core.management.base import BaseCommand
from octofit_tracker.models import User, Team, Activity, Leaderboard, Workout

USERS = [
    {"name": "Clark Kent", "email": "superman@dc.com", "team": "DC"},
    {"name": "Bruce Wayne", "email": "batman@dc.com", "team": "DC"},
    {"name": "Diana Prince", "email": "wonderwoman@dc.com", "team": "DC"},
    {"name": "Tony Stark", "email": "ironman@marvel.com", "team": "Marvel"},
    {"name": "Steve Rogers", "email": "captainamerica@marvel.com", "team": "Marvel"},
    {"name": "Natasha Romanoff", "email": "blackwidow@marvel.com", "team": "Marvel"},
]

TEAMS = [
    {"name": "Marvel"},
    {"name": "DC"},
]

ACTIVITIES = [
    {"user_email": "superman@dc.com", "activity": "Flying", "duration": 120},
    {"user_email": "batman@dc.com", "activity": "Martial Arts", "duration": 90},
    {"user_email": "ironman@marvel.com", "activity": "Suit Training", "duration": 60},
]

LEADERBOARD = [
    {"user_email": "superman@dc.com", "points": 1000},
    {"user_email": "ironman@marvel.com", "points": 950},
]

WORKOUTS = [
    {"name": "Strength Training", "description": "General superhero strength workout."},
    {"name": "Agility Drills", "description": "Improve agility and reflexes."},
]

class Command(BaseCommand):
    help = 'Populate the octofit_db database with test data using Django ORM'

    def handle(self, *args, **options):
        # Delete all data
        User.objects.all().delete()
        Team.objects.all().delete()
        Activity.objects.all().delete()
        Leaderboard.objects.all().delete()
        Workout.objects.all().delete()

        # Create teams
        for team_data in TEAMS:
            Team.objects.create(**team_data)

        # Create users
        for user_data in USERS:
            User.objects.create(**user_data)

        # Create activities
        for activity_data in ACTIVITIES:
            Activity.objects.create(**activity_data)

        # Create leaderboard
        for lb_data in LEADERBOARD:
            Leaderboard.objects.create(**lb_data)

        # Create workouts
        for workout_data in WORKOUTS:
            Workout.objects.create(**workout_data)

        self.stdout.write(self.style.SUCCESS('octofit_db database populated with test data using Django ORM.'))

        self.stdout.write(self.style.SUCCESS('octofit_db database populated with test data.'))
