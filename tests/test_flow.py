def test_integration_flow(client):
    # 1. Register User 2
    client.post(
        "/api/v1/auth/register",
        json={"email": "flow@example.com", "password": "strongpassword123"}
    )
    
    # 2. Login
    login_res = client.post(
        "/api/v1/auth/login",
        data={"username": "flow@example.com", "password": "strongpassword123"}
    )
    token = login_res.json()["access_token"]
    headers = {"Authorization": f"Bearer {token}"}
    
    # 3. Create Goal (Normally this happens via AI endpoint, but we test the direct goal creation here to bypass AI costs in tests)
    goal_res = client.post(
        "/api/v1/goals/",
        json={"title": "Master React", "duration": 30},
        headers=headers
    )
    assert goal_res.status_code == 200
    goal_id = goal_res.json()["id"]
    
    # 4. Create Task
    task_res = client.post(
        "/api/v1/tasks/",
        json={
            "goal_id": goal_id,
            "title": "Learn Hooks",
            "status": "pending",
            "date": "2026-04-24" # Example date
        },
        headers=headers
    )
    assert task_res.status_code == 200
    task_id = task_res.json()["id"]
    
    # 5. Complete Task
    update_res = client.patch(
        f"/api/v1/tasks/{task_id}/status",
        json={"status": "completed"},
        headers=headers
    )
    assert update_res.status_code == 200
    assert update_res.json()["status"] == "completed"
    
    # 6. Check Analytics Streak
    streak_res = client.get("/api/v1/analytics/streak", headers=headers)
    assert streak_res.status_code == 200
    # Streak might be 0 if the task date isn't "today", but the endpoint should succeed
    assert "current_streak" in streak_res.json()
