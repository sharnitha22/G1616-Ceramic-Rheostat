# Phase 14: Collision Detection and Life System

## Objective
To detect interactions between the player and blocks and manage player lives.

## Collision Detection
The Canvas rendering module includes collision detection using an Axis-Aligned Bounding Box (AABB) approach.

## Main Activities
- Checked the positions of the player and blocks.
- Detected overlapping game objects.
- Integrated collision checking into the game loop.
- Added a collision cooldown to manage repeated collision detection.
- Connected collisions with the life management system.

## Life Management
The game starts with three lives.

The loseLife() function decreases the remaining lives after a collision.

When the lives reach zero, the game changes to the lost state.

## Outcome
Collision detection and life management were integrated into the gameplay system.

## Status
Completed.