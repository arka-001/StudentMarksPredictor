# 🔌 API Documentation - Student Marks Predictor

## Overview

The Student Marks Predictor API is a RESTful web service built with Django REST Framework that provides machine learning-based mark predictions and training data management.

**Base URL:** `http://127.0.0.1:8000/api`

**Authentication:** None (Open API)

**Content-Type:** `application/json`

---

## Endpoints Summary

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/predict/` | Predict student marks |
| GET | `/training-data/` | List all training records |
| POST | `/training-data/` | Add new training record |
| DELETE | `/training-data/{id}/` | Delete specific record |
| POST | `/reset-data/` | Reset to default dataset |
| POST | `/clear-data/` | Delete all training data |
| GET | `/stats/` | Get dataset statistics |

---

## 1. Predict Marks

Predict student marks based on study habits using the trained ML model.

### Request

```http
POST /api/predict/
Content-Type: application/json
```

**Body Parameters:**

| Parameter | Type | Required | Range | Description |
|-----------|------|----------|-------|-------------|
| `study_hours` | float | Yes | 0-24 | Daily study hours |
| `attendance` | float/int | Yes | 0-100 | Attendance percentage |
| `assignments_completed` | int | Yes | 0-10 | Assignments completed |

**Example Request:**

```json
{
  "study_hours": 6.5,
  "attendance": 85,
  "assignments_completed": 8
}
```

### Response

**Success (200 OK):**

```json
{
  "predicted_marks": 82.47,
  "graph_data": [
    {
      "study_hours": 8.5,
      "marks": 94,
      "attendance": 96
    },
    {
      "study_hours": 6.0,
      "marks": 78,
      "attendance": 82
    }
    // ... more records
  ]
}
```

**Error (400 Bad Request):**

```json
{
  "error": "Not enough training data to predict."
}
```

```json
{
  "error": "Invalid input data"
}
```

### Example Code

**cURL:**
```bash
curl -X POST http://127.0.0.1:8000/api/predict/ \
  -H "Content-Type: application/json" \
  -d '{"study_hours":6.5,"attendance":85,"assignments_completed":8}'
```

**Python:**
```python
import requests

url = "http://127.0.0.1:8000/api/predict/"
data = {
    "study_hours": 6.5,
    "attendance": 85,
    "assignments_completed": 8
}

response = requests.post(url, json=data)
result = response.json()
print(f"Predicted Marks: {result['predicted_marks']}%")
```

**JavaScript:**
```javascript
const response = await fetch('http://127.0.0.1:8000/api/predict/', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({
    study_hours: 6.5,
    attendance: 85,
    assignments_completed: 8
  })
});

const data = await response.json();
console.log(`Predicted: ${data.predicted_marks}%`);
```

---

## 2. Get Training Data

Retrieve all training records from the database.

### Request

```http
GET /api/training-data/
```

**Query Parameters:** None

### Response

**Success (200 OK):**

```json
[
  {
    "id": 1,
    "study_hours": 8.5,
    "attendance": 96,
    "assignments_completed": 10,
    "marks": 94,
    "timestamp": "2025-12-09T03:15:22.123456Z"
  },
  {
    "id": 2,
    "study_hours": 6.0,
    "attendance": 82,
    "assignments_completed": 7,
    "marks": 78,
    "timestamp": "2025-12-09T03:15:22.234567Z"
  }
  // ... more records
]
```

### Example Code

**cURL:**
```bash
curl http://127.0.0.1:8000/api/training-data/
```

**Python:**
```python
import requests

response = requests.get("http://127.0.0.1:8000/api/training-data/")
data = response.json()

for record in data:
    print(f"ID {record['id']}: {record['study_hours']}h → {record['marks']}%")
```

---

## 3. Add Training Record

Add a new student record to the training dataset. The ML model automatically retrains after addition.

### Request

```http
POST /api/training-data/
Content-Type: application/json
```

**Body Parameters:**

| Parameter | Type | Required | Range | Description |
|-----------|------|----------|-------|-------------|
| `study_hours` | float | Yes | 0-24 | Daily study hours |
| `attendance` | float/int | Yes | 0-100 | Attendance percentage |
| `assignments_completed` | int | Yes | 0-10 | Assignments completed |
| `marks` | float | Yes | 0-100 | Actual marks obtained |

**Example Request:**

```json
{
  "study_hours": 7.0,
  "attendance": 88,
  "assignments_completed": 9,
  "marks": 86
}
```

### Response

**Success (201 Created):**

```json
{
  "id": 31,
  "study_hours": 7.0,
  "attendance": 88,
  "assignments_completed": 9,
  "marks": 86,
  "timestamp": "2025-12-09T04:30:15.123456Z"
}
```

**Error (400 Bad Request):**

```json
{
  "study_hours": ["This field is required."],
  "marks": ["Ensure this value is less than or equal to 100."]
}
```

### Example Code

**cURL:**
```bash
curl -X POST http://127.0.0.1:8000/api/training-data/ \
  -H "Content-Type: application/json" \
  -d '{"study_hours":7.0,"attendance":88,"assignments_completed":9,"marks":86}'
```

**Python:**
```python
import requests

url = "http://127.0.0.1:8000/api/training-data/"
new_record = {
    "study_hours": 7.0,
    "attendance": 88,
    "assignments_completed": 9,
    "marks": 86
}

response = requests.post(url, json=new_record)
print(f"Created record ID: {response.json()['id']}")
```

---

## 4. Delete Training Record

Delete a specific training record by ID. Model automatically retrains after deletion.

### Request

```http
DELETE /api/training-data/{id}/
```

**Path Parameters:**

| Parameter | Type | Description |
|-----------|------|-------------|
| `id` | int | Record ID to delete |

### Response

**Success (204 No Content):**

No response body.

**Error (404 Not Found):**

```json
{
  "detail": "Not found."
}
```

### Example Code

**cURL:**
```bash
curl -X DELETE http://127.0.0.1:8000/api/training-data/31/
```

**Python:**
```python
import requests

record_id = 31
response = requests.delete(f"http://127.0.0.1:8000/api/training-data/{record_id}/")

if response.status_code == 204:
    print(f"Record {record_id} deleted successfully")
```

---

## 5. Reset to Default Data

Clear all training data and repopulate with 30 curated default examples. Model retrains automatically.

### Request

```http
POST /api/reset-data/
```

**Body Parameters:** None

### Response

**Success (200 OK):**

```json
{
  "message": "Data reset to defaults and model retrained."
}
```

### Example Code

**cURL:**
```bash
curl -X POST http://127.0.0.1:8000/api/reset-data/
```

**Python:**
```python
import requests

response = requests.post("http://127.0.0.1:8000/api/reset-data/")
print(response.json()['message'])
```

---

## 6. Clear All Data

Delete all training records without reseeding. Model becomes untrained.

### Request

```http
POST /api/clear-data/
```

**Body Parameters:** None

### Response

**Success (200 OK):**

```json
{
  "message": "All training data deleted."
}
```

### Example Code

**cURL:**
```bash
curl -X POST http://127.0.0.1:8000/api/clear-data/
```

**Python:**
```python
import requests

response = requests.post("http://127.0.0.1:8000/api/clear-data/")
print(response.json()['message'])
```

---

## 7. Get Statistics

Retrieve dataset statistics including totals, averages, and category distribution.

### Request

```http
GET /api/stats/
```

**Query Parameters:** None

### Response

**Success (200 OK):**

```json
{
  "total_students": 30,
  "avg_marks": 66.27,
  "avg_hours": 4.82,
  "basic": 9,
  "intermediate": 14,
  "advanced": 7
}
```

**Response Fields:**

| Field | Type | Description |
|-------|------|-------------|
| `total_students` | int | Total records in database |
| `avg_marks` | float/null | Average marks (null if no data) |
| `avg_hours` | float/null | Average study hours (null if no data) |
| `basic` | int | Count of students with marks <60% |
| `intermediate` | int | Count of students with marks 60-84% |
| `advanced` | int | Count of students with marks ≥85% |

### Example Code

**cURL:**
```bash
curl http://127.0.0.1:8000/api/stats/
```

**Python:**
```python
import requests

response = requests.get("http://127.0.0.1:8000/api/stats/")
stats = response.json()

print(f"Total Students: {stats['total_students']}")
print(f"Average Marks: {stats['avg_marks']:.2f}%")
print(f"Advanced: {stats['advanced']}, Intermediate: {stats['intermediate']}, Basic: {stats['basic']}")
```

---

## Error Codes

| Code | Status | Description |
|------|--------|-------------|
| 200 | OK | Request successful |
| 201 | Created | Resource created successfully |
| 204 | No Content | Resource deleted successfully |
| 400 | Bad Request | Invalid input or missing required fields |
| 404 | Not Found | Resource not found |
| 500 | Internal Server Error | Server error (check logs) |

---

## Common Error Responses

### Invalid Input Data

```json
{
  "error": "Invalid input data"
}
```

**Cause:** Non-numeric values provided for numeric fields

### Not Enough Training Data

```json
{
  "error": "Not enough training data to predict."
}
```

**Cause:** Attempting to predict with 0 training records

### Field Validation Errors

```json
{
  "study_hours": ["A valid number is required."],
  "attendance": ["Ensure this value is less than or equal to 100."]
}
```

**Cause:** Field constraints violated

---

## Rate Limiting

**Current Implementation:** No rate limiting

**Recommendation for Production:** Implement rate limiting using Django Rate Limiter or similar

---

## CORS Configuration

**Current Setting:** `CORS_ALLOW_ALL_ORIGINS = True`

**Production Warning:** ⚠️ Restrict to specific origins in production:

```python
CORS_ALLOWED_ORIGINS = [
    "https://yourdomain.com",
    "https://app.yourdomain.com"
]
```

---

## Testing the API

### Using Postman

1. Import collection from `postman_collection.json` (if available)
2. Set base URL: `http://127.0.0.1:8000/api`
3. Test each endpoint with example payloads

### Using Python Script

```python
import requests

BASE_URL = "http://127.0.0.1:8000/api"

# Test prediction
predict_resp = requests.post(f"{BASE_URL}/predict/", json={
    "study_hours": 5.5,
    "attendance": 80,
    "assignments_completed": 7
})
print("Prediction:", predict_resp.json())

# Test stats
stats_resp = requests.get(f"{BASE_URL}/stats/")
print("Stats:", stats_resp.json())
```

---

## Webhook Integration (Future)

Not currently implemented. Potential use cases:
- Trigger notifications when predictions are made
- Log predictions to external analytics
- Sync data to cloud storage

---

## Version History

| Version | Date | Changes |
|---------|------|---------|
| 1.0 | 2025-12-09 | Initial API release |

---

## Support

For issues or questions:
- Check the main [README.md](./README.md)
- Review [USAGE.md](./USAGE.md) for examples
- Inspect browser console for frontend errors
- Check Django server logs for backend errors

---

## License

Open-source for educational purposes.
