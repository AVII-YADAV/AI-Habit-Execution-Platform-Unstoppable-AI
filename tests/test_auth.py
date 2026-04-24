def test_register(client):
    response = client.post(
        "/api/v1/auth/register",
        json={"email": "test@example.com", "password": "strongpassword123"}
    )
    assert response.status_code == 200
    data = response.json()
    assert data["email"] == "test@example.com"
    assert "id" in data

def test_login(client):
    response = client.post(
        "/api/v1/auth/login",
        data={"username": "test@example.com", "password": "strongpassword123"}
    )
    assert response.status_code == 200
    data = response.json()
    assert "access_token" in data
    assert data["token_type"] == "bearer"
