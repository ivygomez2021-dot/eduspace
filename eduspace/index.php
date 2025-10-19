<!DOCTYPE html>
<html lang="es">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>EduSpace - Sistema de Reserva de Gabinetes</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script>
      tailwind.config = {
        theme: {
          extend: {
            colors: {
              background: "#fafbfc",
              foreground: "#0f172a",
              card: "#ffffff",
              "card-foreground": "#0f172a",
              primary: "#1e40af",
              "primary-foreground": "#f8fafc",
              secondary: "#e2e8f0",
              "secondary-foreground": "#334155",
              muted: "#f1f5f9",
              "muted-foreground": "#64748b",
              accent: "#dbeafe",
              "accent-foreground": "#1e40af",
              destructive: "#dc2626",
              "destructive-foreground": "#ffffff",
              border: "#e2e8f0",
              "input-background": "#f8fafc",
              ring: "#3b82f6",
            },
          },
        },
      };
    </script>
    <script src="https://unpkg.com/lucide@latest/dist/umd/lucide.js"></script>
    <link rel="stylesheet" href="styles/globals.css" />
  </head>
  <body>
    <!-- Loading Screen -->
    <div
      id="loading"
      class="fixed inset-0 bg-background flex items-center justify-center z-50"
    >
      <div
        class="animate-spin rounded-full h-8 w-8 border-b-2 border-primary"
      ></div>
    </div>

    <!-- Auth Screen -->
    <div id="auth-screen" class="min-h-screen flex">
      <div class="w-full flex flex-col lg:flex-row" style="min-height: 100vh">
        <!-- Left Panel - Descriptive Section -->
        <div
          class="hidden lg:flex lg:w-1/2 relative overflow-hidden bg-gradient-to-br from-slate-900 via-blue-900 to-indigo-900"
        >
          <!-- Animated gradient overlay -->
          <div class="absolute inset-0 opacity-30">
            <div
              class="absolute top-0 -left-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob"
            ></div>
            <div
              class="absolute top-0 -right-40 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-2000"
            ></div>
            <div
              class="absolute -bottom-40 left-20 w-80 h-80 bg-indigo-500 rounded-full mix-blend-multiply filter blur-3xl animate-blob animation-delay-4000"
            ></div>
          </div>

          <!-- Glass morphism effect -->
          <div
            class="absolute inset-0 bg-gradient-to-br from-white/5 via-transparent to-white/5 backdrop-blur-3xl"
          ></div>

          <!-- Content -->
          <div
            class="relative z-10 flex flex-col justify-center px-12 py-16 text-white"
          >
            <div class="mb-8">
              <div
                class="inline-flex items-center justify-center w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl mb-6"
              >
                <svg
                  class="w-10 h-10 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    stroke-linecap="round"
                    stroke-linejoin="round"
                    stroke-width="2"
                    d="M19 21V5a2 2 0 00-2-2H7a2 2 0 00-2 2v16m14 0h2m-2 0h-5m-9 0H3m2 0h5M9 7h1m-1 4h1m4-4h1m-1 4h1m-5 10v-5a1 1 0 011-1h2a1 1 0 011 1v5m-4 0h4"
                  ></path>
                </svg>
              </div>
              <h1 class="text-4xl font-bold mb-4">Bienvenido a EduSpace</h1>
              <div class="w-20 h-1 bg-blue-300 rounded-full mb-6"></div>
              <p class="text-xl text-blue-100 leading-relaxed mb-6">
                Somos <span class="font-semibold text-white">EduSpace</span>,
                una plataforma diseñada para organizar de forma fácil y sencilla
                la reserva de gabinetes de nuestra institución académica.
              </p>
            </div>

            <div class="space-y-4">
              <div class="flex items-start space-x-3">
                <div
                  class="flex-shrink-0 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center"
                >
                  <svg
                    class="w-5 h-5 text-blue-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                    ></path>
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold mb-1">Gestión Eficiente</h3>
                  <p class="text-blue-200 text-sm">
                    Reserva gabinetes de manera rápida y sin complicaciones
                  </p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div
                  class="flex-shrink-0 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center"
                >
                  <svg
                    class="w-5 h-5 text-blue-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                    ></path>
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold mb-1">Control en Tiempo Real</h3>
                  <p class="text-blue-200 text-sm">
                    Visualiza disponibilidad y gestiona tus reservas al instante
                  </p>
                </div>
              </div>
              <div class="flex items-start space-x-3">
                <div
                  class="flex-shrink-0 w-10 h-10 bg-white/10 backdrop-blur-sm rounded-lg flex items-center justify-center"
                >
                  <svg
                    class="w-5 h-5 text-blue-200"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      stroke-linecap="round"
                      stroke-linejoin="round"
                      stroke-width="2"
                      d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"
                    ></path>
                  </svg>
                </div>
                <div>
                  <h3 class="font-semibold mb-1">Comunicación Directa</h3>
                  <p class="text-blue-200 text-sm">
                    Chat integrado con el administrador para resolver dudas
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Right Panel - Login/Register Form -->
        <div class="w-full lg:w-1/2 bg-white flex items-center justify-center">
          <div class="px-6 pb-6 pt-6 lg:px-12 lg:py-16 w-full max-w-md">
            <!-- Mobile Logo -->
            <div class="text-center space-y-3 pb-6 lg:hidden">
              <h1 class="text-blue-600 text-2xl font-semibold">EduSpace</h1>
              <p class="text-gray-600">Sistema de Reserva de Gabinetes</p>
            </div>

            <!-- Desktop Header -->
            <div class="hidden lg:block mb-8">
              <h1 class="text-blue-600 text-3xl font-bold mb-2">EduSpace</h1>
              <p class="text-gray-600">Accede a tu cuenta</p>
            </div>

            <div class="w-full">
              <div class="grid w-full grid-cols-2 bg-muted rounded-lg p-1">
                <button
                  id="login-tab"
                  class="auth-tab active bg-background text-foreground shadow-sm rounded-md py-1.5 px-3 text-sm font-medium transition-all"
                >
                  Iniciar Sesión
                </button>
                <button
                  id="register-tab"
                  class="auth-tab text-muted-foreground py-1.5 px-3 text-sm font-medium transition-all"
                >
                  Registrarse
                </button>
              </div>

              <!-- Login Form -->
              <div id="login-form" class="auth-content active mt-4">
                <form class="space-y-4">
                  <div class="space-y-2">
                    <label for="login-email" class="text-sm font-medium"
                      >Email</label
                    >
                    <input
                      id="login-email"
                      type="email"
                      placeholder="tu@email.com"
                      required
                      class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <div class="space-y-2">
                    <label for="login-password" class="text-sm font-medium"
                      >Contraseña</label
                    >
                    <input
                      id="login-password"
                      type="password"
                      required
                      class="w-full px-3 py-2 border border-gray-300 rounded-md bg-gray-50 text-gray-900 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    id="login-submit"
                    class="w-full bg-blue-600 text-white hover:bg-blue-700 py-2 px-4 rounded-md font-medium transition-colors"
                  >
                    Iniciar Sesión
                  </button>
                </form>
              </div>

              <!-- Register Form -->
              <div
                id="register-form"
                class="auth-content mt-4"
                style="display: none"
              >
                <form class="space-y-4">
                  <div class="space-y-2">
                    <label for="register-name" class="text-sm font-medium"
                      >Nombre Completo</label
                    >
                    <input
                      id="register-name"
                      type="text"
                      placeholder="Tu nombre"
                      required
                      class="w-full px-3 py-2 border border-border rounded-md bg-input-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring outline-none"
                    />
                  </div>
                  <div class="space-y-2">
                    <label for="register-email" class="text-sm font-medium"
                      >Email</label
                    >
                    <input
                      id="register-email"
                      type="email"
                      placeholder="tu@email.com"
                      required
                      class="w-full px-3 py-2 border border-border rounded-md bg-input-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring outline-none"
                    />
                  </div>
                  <div class="space-y-2">
                    <label for="register-password" class="text-sm font-medium"
                      >Contraseña</label
                    >
                    <input
                      id="register-password"
                      type="password"
                      required
                      class="w-full px-3 py-2 border border-border rounded-md bg-input-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring outline-none"
                    />
                  </div>
                  <div class="space-y-2">
                    <label
                      for="register-confirm-password"
                      class="text-sm font-medium"
                      >Confirmar Contraseña</label
                    >
                    <input
                      id="register-confirm-password"
                      type="password"
                      required
                      class="w-full px-3 py-2 border border-border rounded-md bg-input-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring outline-none"
                    />
                  </div>
                  <div class="space-y-2">
                    <label class="text-sm font-medium">Materias a dar</label>
                    <div
                      class="space-y-2 p-3 border border-border rounded-md bg-input-background"
                    >
                      <label class="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          name="subjects"
                          value="dibujo-tecnico"
                          class="rounded border-border text-primary focus:ring-ring focus:ring-2"
                        />
                        <span class="text-sm">Dibujo técnico</span>
                      </label>
                      <label class="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          name="subjects"
                          value="taller"
                          class="rounded border-border text-primary focus:ring-ring focus:ring-2"
                        />
                        <span class="text-sm">Taller</span>
                      </label>
                      <label class="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          name="subjects"
                          value="programacion-redes"
                          class="rounded border-border text-primary focus:ring-ring focus:ring-2"
                        />
                        <span class="text-sm">Programación sobre redes</span>
                      </label>
                      <label class="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          name="subjects"
                          value="desarrollo-sistemas"
                          class="rounded border-border text-primary focus:ring-ring focus:ring-2"
                        />
                        <span class="text-sm">Desarrollo de sistemas</span>
                      </label>
                      <label class="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          name="subjects"
                          value="administracion-redes"
                          class="rounded border-border text-primary focus:ring-ring focus:ring-2"
                        />
                        <span class="text-sm">Administración sobre redes</span>
                      </label>
                    </div>
                  </div>
                  <button
                    type="submit"
                    id="register-submit"
                    class="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-2 px-4 rounded-md font-medium transition-colors"
                  >
                    Registrarse
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- Teacher Dashboard -->
    <div
      id="teacher-dashboard"
      class="min-h-screen bg-background"
      style="display: none"
    >
      <!-- Header -->
      <header class="bg-card shadow-sm border-b border-border">
        <div class="max-w-6xl mx-auto px-4 py-4">
          <div class="flex items-center justify-between">
            <div>
              <h1 class="text-xl font-semibold text-primary">EduSpace</h1>
              <p class="text-sm text-muted-foreground" id="welcome-teacher">
                Bienvenido, Profesor
              </p>
            </div>
            <div class="flex items-center gap-2">
              <span
                class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-secondary text-secondary-foreground"
              >
                Profesor
              </span>
              <button
                id="teacher-logout"
                class="flex items-center gap-2 px-3 py-1.5 text-sm border border-border rounded-md hover:bg-accent transition-colors"
              >
                <i data-lucide="log-out" class="h-4 w-4"></i>
                Salir
              </button>
            </div>
          </div>
        </div>
      </header>

      <!-- Navigation -->
      <nav class="bg-card border-b border-border">
        <div class="max-w-6xl mx-auto px-4">
          <div class="flex space-x-1">
            <button class="nav-button active" data-view="classrooms">
              <i data-lucide="map-pin" class="h-4 w-4 mr-2"></i>
              Gabinetes
            </button>
            <button class="nav-button" data-view="reserve">
              <i data-lucide="plus" class="h-4 w-4 mr-2"></i>
              Nueva Reserva
            </button>
            <button class="nav-button" data-view="my-reservations">
              <i data-lucide="calendar" class="h-4 w-4 mr-2"></i>
              Mis Reservas <span id="reservation-count" class="ml-1">(0)</span>
            </button>
            <button class="nav-button" data-view="chat">
              <i data-lucide="message-circle" class="h-4 w-4 mr-2"></i>
              Chat Admin
            </button>
          </div>
        </div>
      </nav>

      <!-- Content -->
      <main class="max-w-6xl mx-auto px-4 py-6">
        <!-- Classrooms View -->
        <div id="classrooms-view" class="view-content">
          <div class="space-y-6">
            <div class="flex items-center justify-between">
              <div>
                <h2>Gabinetes Disponibles</h2>
                <p class="text-muted-foreground">
                  Explora los gabinetes disponibles y solicita una reserva
                </p>
              </div>
              <button
                id="new-reservation-btn"
                class="flex items-center gap-2 bg-primary text-primary-foreground px-4 py-2 rounded-md hover:bg-primary/90 transition-colors"
              >
                <i data-lucide="calendar" class="h-4 w-4"></i>
                Nueva Reserva
              </button>
            </div>
            <div
              id="classrooms-grid"
              class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6"
            >
              <!-- Classrooms will be rendered here -->
            </div>
          </div>
        </div>

        <!-- Reserve View -->
        <div id="reserve-view" class="view-content" style="display: none">
          <div class="max-w-2xl mx-auto space-y-6">
            <div>
              <h2>Nueva Reserva</h2>
              <p class="text-muted-foreground">
                Completa el formulario para solicitar la reserva de un gabinete
              </p>
            </div>
            <div class="bg-card shadow-lg border border-border rounded-lg">
              <div class="p-6 border-b border-border">
                <h3 class="flex items-center gap-2 text-lg font-medium">
                  <i data-lucide="calendar" class="h-5 w-5"></i>
                  Información de la Reserva
                </h3>
                <p class="text-muted-foreground text-sm mt-1">
                  Selecciona el gabinete, fecha y horario para tu reserva
                </p>
              </div>
              <div class="p-6">
                <form id="reservation-form" class="space-y-6">
                  <div class="space-y-2">
                    <label for="classroom-select" class="text-sm font-medium"
                      >Gabinete</label
                    >
                    <select
                      id="classroom-select"
                      required
                      class="w-full px-3 py-2 border border-border rounded-md bg-input-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring outline-none"
                    >
                      <option value="">Selecciona un gabinete</option>
                    </select>
                  </div>

                  <div
                    id="classroom-details"
                    class="p-3 bg-muted rounded-lg space-y-2"
                    style="display: none"
                  >
                    <!-- Selected classroom details will be shown here -->
                  </div>

                  <div class="space-y-4">
                    <div class="space-y-2">
                      <label for="reservation-date" class="text-sm font-medium"
                        >Fecha</label
                      >
                      <input
                        id="reservation-date"
                        type="date"
                        required
                        class="w-full px-3 py-2 border-2 border-border rounded-md bg-input-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring outline-none transition-all duration-300"
                      />
                      <div class="calendar-legend">
                        <div class="calendar-legend-item">
                          <span class="calendar-legend-dot bg-green-500"></span>
                          <span class="text-muted-foreground text-xs"
                            >Disponible</span
                          >
                        </div>
                        <div class="calendar-legend-item">
                          <span
                            class="calendar-legend-dot bg-yellow-500"
                          ></span>
                          <span class="text-muted-foreground text-xs"
                            >Con solicitudes pendientes</span
                          >
                        </div>
                        <div class="calendar-legend-item">
                          <span class="calendar-legend-dot bg-red-500"></span>
                          <span class="text-muted-foreground text-xs"
                            >Con reservas aprobadas</span
                          >
                        </div>
                      </div>
                      <p class="text-xs text-muted-foreground mt-2 italic">
                        💡 El color del borde cambiará según la disponibilidad
                        del día seleccionado
                      </p>
                    </div>

                    <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div class="space-y-2">
                        <label for="start-time" class="text-sm font-medium"
                          >Hora de Inicio</label
                        >
                        <select
                          id="start-time"
                          required
                          disabled
                          class="w-full px-3 py-2 border border-border rounded-md bg-input-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <option value="">Selecciona fecha primero</option>
                        </select>
                      </div>
                      <div class="space-y-2">
                        <label for="end-time" class="text-sm font-medium"
                          >Hora de Fin</label
                        >
                        <select
                          id="end-time"
                          required
                          disabled
                          class="w-full px-3 py-2 border border-border rounded-md bg-input-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring outline-none disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                          <option value="">Selecciona hora de inicio</option>
                        </select>
                      </div>
                    </div>
                  </div>

                  <div
                    id="conflict-alert"
                    class="p-4 border border-destructive bg-destructive/10 rounded-lg"
                    style="display: none"
                  >
                    <div class="flex gap-2">
                      <i
                        data-lucide="alert-circle"
                        class="h-4 w-4 text-destructive mt-0.5"
                      ></i>
                      <div>
                        <p class="text-sm font-medium text-destructive">
                          Conflicto de horario:
                        </p>
                        <p class="text-sm text-destructive/80 mt-1">
                          El gabinete que estás solicitando ya fue reservado por
                          otro docente para el mismo día y horario. Por favor,
                          elije otro horario o intenta con otro gabinete.
                        </p>
                        <div id="conflict-details" class="mt-2 space-y-1">
                          <!-- Conflict details will be shown here -->
                        </div>
                      </div>
                    </div>
                  </div>

                  <div class="space-y-2">
                    <label for="reservation-purpose" class="text-sm font-medium"
                      >Propósito de la reserva</label
                    >
                    <textarea
                      id="reservation-purpose"
                      rows="3"
                      required
                      placeholder="Describe brevemente el propósito de la reserva (ej: Clase de Informática 3er año, Taller de programación, etc.)"
                      class="w-full px-3 py-2 border border-border rounded-md bg-input-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring outline-none resize-none"
                    ></textarea>
                  </div>

                  <button
                    type="submit"
                    id="submit-reservation"
                    class="w-full bg-primary text-primary-foreground hover:bg-primary/90 py-2 px-4 rounded-md font-medium transition-colors flex items-center justify-center gap-2"
                    disabled
                  >
                    <i data-lucide="clock" class="h-4 w-4"></i>
                    Solicitar Reserva
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>

        <!-- My Reservations View -->
        <div
          id="my-reservations-view"
          class="view-content"
          style="display: none"
        >
          <div class="space-y-6">
            <div>
              <h2>Mis Reservas</h2>
              <p class="text-muted-foreground">
                Gestiona tus reservas de gabinetes
              </p>
            </div>
            <div id="reservations-container">
              <!-- Reservations will be rendered here -->
            </div>
            <div
              id="no-reservations"
              class="text-center py-12"
              style="display: none"
            >
              <i
                data-lucide="calendar"
                class="h-12 w-12 mx-auto text-muted-foreground mb-4"
              ></i>
              <h3>No tienes reservas</h3>
              <p class="text-muted-foreground">
                Aún no has realizado ninguna reserva de gabinete
              </p>
            </div>
          </div>
        </div>

        <!-- Chat View -->
        <div id="chat-view" class="view-content" style="display: none">
          <div class="space-y-6">
            <div>
              <h2>Chat con Administrador</h2>
              <p class="text-muted-foreground">
                Comunícate directamente con el administrador para resolver tus
                dudas
              </p>
            </div>
            <div
              class="bg-card h-[600px] flex flex-col shadow-lg border border-border rounded-lg"
            >
              <div
                class="flex items-center space-x-2 p-4 border-b border-border"
              >
                <i data-lucide="message-circle" class="h-5 w-5"></i>
                <div>
                  <h3 class="text-base font-medium">
                    Conversación con Administrador
                  </h3>
                  <p class="text-sm text-muted-foreground">
                    En línea - Responde rápidamente
                  </p>
                </div>
              </div>
              <div class="flex-1 flex flex-col space-y-4 p-4">
                <div
                  id="chat-messages"
                  class="flex-1 overflow-y-auto pr-4 space-y-4"
                >
                  <!-- Messages will be rendered here -->
                </div>
                <div class="flex gap-2 pt-2 border-t border-border">
                  <input
                    id="chat-input"
                    type="text"
                    placeholder="Escribe tu mensaje..."
                    class="flex-1 px-3 py-2 border border-border rounded-md bg-input-background text-foreground focus:ring-2 focus:ring-ring focus:border-ring outline-none"
                  />
                  <button
                    id="send-message"
                    disabled
                    class="bg-primary text-primary-foreground hover:bg-primary/90 px-4 py-2 rounded-md transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <i data-lucide="send" class="h-4 w-4"></i>
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>

    <!-- Admin Dashboard -->
    <div
      id="admin-dashboard"
      class="min-h-screen bg-background"
      style="display: none"
    >
      <!-- Header -->
      <div class="border-b bg-card">
        <div class="container mx-auto px-4 py-4">
          <div class="flex items-center justify-between">
            <div class="flex items-center gap-3">
              <div
                class="h-10 w-10 rounded-full bg-primary text-primary-foreground flex items-center justify-center font-medium"
                id="admin-avatar"
              >
                A
              </div>
              <div>
                <h1 class="font-medium" id="admin-name">Administrador</h1>
                <span
                  class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-primary text-primary-foreground"
                >
                  Administrador
                </span>
              </div>
            </div>
            <button
              id="admin-logout"
              class="flex items-center gap-2 px-3 py-1.5 text-sm border border-border rounded-md hover:bg-accent transition-colors"
            >
              <i data-lucide="log-out" class="h-4 w-4"></i>
              Salir
            </button>
          </div>
        </div>
      </div>

      <!-- Main Content -->
    </div>

    <!-- Confirmation Modal -->
    <div
      id="confirmation-modal"
      class="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      style="display: none"
    >
      <div
        class="bg-card border border-border rounded-lg p-6 max-w-md w-full mx-4"
      >
        <h3 id="modal-title" class="font-medium mb-2">Confirmar acción</h3>
        <p id="modal-description" class="text-muted-foreground mb-4">
          ¿Estás seguro de que quieres realizar esta acción?
        </p>
        <div class="flex gap-2 justify-end">
          <button
            id="modal-cancel"
            class="px-4 py-2 border border-border rounded-md hover:bg-accent transition-colors"
          >
            Cancelar
          </button>
          <button
            id="modal-confirm"
            class="px-4 py-2 bg-destructive text-destructive-foreground rounded-md hover:bg-destructive/90 transition-colors"
          >
            Confirmar
          </button>
        </div>
      </div>
    </div>

    <script src="script.js"></script>
  </body>
</html>
