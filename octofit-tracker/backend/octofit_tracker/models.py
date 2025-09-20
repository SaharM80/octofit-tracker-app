
from djongo import models

class User(models.Model):
	id = models.CharField(primary_key=True, max_length=24, editable=False, blank=True)
	name = models.CharField(max_length=100)
	email = models.EmailField(unique=True)
	team = models.CharField(max_length=50)
	def __str__(self):
		return self.name

class Team(models.Model):
	id = models.CharField(primary_key=True, max_length=24, editable=False, blank=True)
	name = models.CharField(max_length=50, unique=True)
	def __str__(self):
		return self.name

class Activity(models.Model):
	id = models.CharField(primary_key=True, max_length=24, editable=False, blank=True)
	user_email = models.EmailField()
	activity = models.CharField(max_length=100)
	duration = models.IntegerField()
	def __str__(self):
		return f"{self.user_email} - {self.activity}"

class Leaderboard(models.Model):
	id = models.CharField(primary_key=True, max_length=24, editable=False, blank=True)
	user_email = models.EmailField()
	points = models.IntegerField()
	def __str__(self):
		return f"{self.user_email} - {self.points}"

class Workout(models.Model):
	id = models.CharField(primary_key=True, max_length=24, editable=False, blank=True)
	name = models.CharField(max_length=100)
	description = models.TextField()
	def __str__(self):
		return self.name
