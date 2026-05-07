# CampusVoice Backend

This backend uses Express, MongoDB, Mongoose, JWT auth, and bcrypt password hashing. It does not include any ML work.

## Manual Setup

1. Install the new backend packages:

```bash
npm install
```

2. Create a `.env` file in the project root by copying `.env.example`.

3. Put your MongoDB connection string in `.env`:

```env
MONGODB_URI=mongodb+srv://YOUR_USERNAME:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/campusvoice?retryWrites=true&w=majority
```

4. Put a long random value in `JWT_SECRET`:

```env
JWT_SECRET=replace-this-with-a-long-random-secret
```

5. Seed demo users:

```bash
npm run seed
```

6. Start the backend:

```bash
npm run server
```

The backend runs on `http://127.0.0.1:5000` by default.

## Demo Logins After Seeding

Student:
- ID/email: `STU-22041` or `student@campus.edu`
- Password: `password123`

Department:
- ID: `DEPT-ELEC`, `DEPT-WIFI`, `DEPT-MAINT`, or `DEPT-ADMIN`
- Password: `dept123`

Superadmin:
- ID: `SUPER-ADMIN`
- Password: `admin123`

## Main Routes

- `GET /api/health`
- `POST /api/auth/student/register`
- `POST /api/auth/student/login`
- `POST /api/auth/department/login`
- `GET /api/complaints`
- `POST /api/complaints`
- `POST /api/complaints/:id/upvote`
- `PATCH /api/complaints/:id/status`
- `DELETE /api/complaints/:id`
