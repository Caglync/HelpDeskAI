\# HelpDeskAI



HelpDeskAI is a full-stack internal IT help desk and ticket management application.



\## Tech Stack



\### Backend

\- ASP.NET Core Web API

\- C#

\- Entity Framework Core

\- SQL Server

\- JWT Authentication

\- Swagger / OpenAPI



\### Frontend

\- React

\- TypeScript

\- Vite

\- Tailwind CSS



\## Features



\- User login with JWT authentication

\- User and Admin roles

\- Role-based authorization

\- Ticket creation

\- Ticket listing

\- Ticket detail view

\- Ticket editing

\- Ticket deletion

\- Ticket status management

\- User-to-ticket relationship

\- Dashboard with real ticket statistics

\- Automatic logout on expired JWT

\- Responsive modern HelpDesk dashboard

\- Frontend-only HelpDeskAI Assistant

\- React frontend served directly by ASP.NET Core



\## Roles



\### User

\- Create tickets

\- View permitted tickets

\- View ticket status



\### Admin

\- View all tickets

\- Edit tickets

\- Delete tickets

\- Change ticket status



\## Running the Project



\### Requirements



\- .NET 10 SDK

\- Node.js

\- SQL Server



\### Database



Update the connection string in `HelpDeskAI/appsettings.json` for your local SQL Server instance.



Apply migrations:



```bash

dotnet ef database update --project HelpDeskAI/HelpDeskAI.csproj

