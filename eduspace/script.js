// EduSpace Application - JavaScript Implementation
console.log('[EduSpace] Script loaded');

class EduSpaceApp {
    constructor() {
        console.log('[EduSpace] Constructor started');
        
        // Application state
        this.currentUser = null;
        this.currentView = 'classrooms';
        this.reservations = [];
        this.messages = [];
        this.selectedClassroomId = null;
        this.currentAction = null;
        
        this.classrooms = [
            {
                id: '1',
                name: 'Gabinete 1',
                capacity: 30,
                equipment: ['20 Computadoras', 'Pizarrón digital', 'Aire acondicionado'],
                location: 'Piso 2',
                image: 'https://images.unsplash.com/photo-1665860817333-a61810b54278?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBjbGFzc3Jvb20lMjBpbnRlcmlvcnxlbnwxfHx8fDE3NTYzMjAwMDh8MA&ixlib=rb-4.1.0&q=80&w=1080'
            },
            {
                id: '2',
                name: 'Gabinete 2',
                capacity: 30,
                equipment: ['25 Computadoras', 'Proyector', 'Pizarrón digital'],
                location: 'Piso 4',
                image: 'https://images.unsplash.com/photo-1642552194312-1ae7102f89e7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjb21wdXRlciUyMGxhYiUyMHVuaXZlcnNpdHl8ZW58MXx8fHwxNzU2MzIwMDExfDA&ixlib=rb-4.1.0&q=80&w=1080'
            },
            {
                id: '3',
                name: 'Gabinete 3',
                capacity: 30,
                equipment: ['18 Computadoras', 'Pizarrón digital', 'Aire acondicionado'],
                location: 'Piso 5',
                image: 'https://images.unsplash.com/photo-1689150571822-1b573b695391?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdWRpdG9yaXVtJTIwY29uZmVyZW5jZSUyMGhhbGx8ZW58MXx8fHwxNzU2MzIwMDE0fDA&ixlib=rb-4.1.0&q=80&w=1080'
            },
            {
                id: '4',
                name: 'Gabinete 4',
                capacity: 30,
                equipment: ['15 Computadoras', 'Pizarrón digital', 'Aire acondicionado'],
                location: 'Piso 5',
                image: 'https://images.unsplash.com/photo-1703355685952-03ed19f70f51?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtZWV0aW5nJTIwcm9vbSUyMG9mZmljZXxlbnwxfHx8fDE3NTYzMjAwMTZ8MA&ixlib=rb-4.1.0&q=80&w=1080'
            }
        ];

        console.log('[EduSpace] State initialized');
        this.initializeApp();
    }

    initializeApp() {
        console.log('[EduSpace] Initializing app');
        try {
            this.loadMockData();
            console.log('[EduSpace] Mock data loaded');
            
            this.setupEventListeners();
            console.log('[EduSpace] Event listeners setup');
            
            this.initializeLucideIcons();
            console.log('[EduSpace] Lucide icons initialized');
            
            this.hideLoading();
            console.log('[EduSpace] Loading screen hidden');
        } catch (error) {
            console.error('[EduSpace] Error during initialization:', error);
            this.hideLoading();
        }
    }

    loadMockData() {
        this.reservations = [
            {
                id: '1',
                classroomId: '1',
                userId: 'teacher1',
                teacherName: 'Dr. Juan Pérez',
                teacherEmail: 'profesor@edu.com',
                date: '2025-10-15',
                startTime: '10:00',
                endTime: '12:00',
                purpose: 'Clase de Informática - 3er año',
                status: 'approved',
                createdAt: '2025-10-14T10:00:00Z',
                approvedAt: '2025-10-14T14:30:00Z'
            },
            {
                id: '2',
                classroomId: '2',
                userId: 'teacher2',
                teacherName: 'Prof. María González',
                teacherEmail: 'maria@edu.com',
                date: '2025-10-16',
                startTime: '08:00',
                endTime: '10:00',
                purpose: 'Taller de programación - 4to año',
                status: 'pending',
                createdAt: '2025-10-14T16:00:00Z'
            }
        ];

        this.messages = [
            {
                id: '1',
                senderId: 'admin',
                senderName: 'Administrador',
                senderRole: 'admin',
                content: '¡Hola! Estoy aquí para ayudarte con cualquier consulta sobre las reservas de gabinetes.',
                timestamp: new Date().toISOString()
            }
        ];
    }

    setupEventListeners() {
        console.log('[EduSpace] Setting up event listeners');
        
        // Auth tab switching
        const loginTab = document.getElementById('login-tab');
        const registerTab = document.getElementById('register-tab');
        if (loginTab) loginTab.addEventListener('click', () => this.switchAuthTab('login'));
        if (registerTab) registerTab.addEventListener('click', () => this.switchAuthTab('register'));

        // Auth forms
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        if (loginForm) loginForm.addEventListener('submit', (e) => this.handleLogin(e));
        if (registerForm) registerForm.addEventListener('submit', (e) => this.handleRegister(e));

        // Navigation buttons
        document.querySelectorAll('.nav-button').forEach(btn => {
            btn.addEventListener('click', () => this.switchView(btn.dataset.view));
        });

        // New reservation button
        const newReservationBtn = document.getElementById('new-reservation-btn');
        if (newReservationBtn) newReservationBtn.addEventListener('click', () => this.switchView('reserve'));

        // Logout buttons
        const teacherLogout = document.getElementById('teacher-logout');
        const adminLogout = document.getElementById('admin-logout');
        if (teacherLogout) teacherLogout.addEventListener('click', () => this.handleLogout());
        if (adminLogout) adminLogout.addEventListener('click', () => this.handleLogout());

        // Reservation form
        const reservationForm = document.getElementById('reservation-form');
        const classroomSelect = document.getElementById('classroom-select');
        const reservationDate = document.getElementById('reservation-date');
        const startTime = document.getElementById('start-time');
        const endTime = document.getElementById('end-time');
        
        if (reservationForm) reservationForm.addEventListener('submit', (e) => this.handleReservationSubmit(e));
        if (classroomSelect) classroomSelect.addEventListener('change', (e) => this.handleClassroomSelect(e));
        if (reservationDate) {
            reservationDate.addEventListener('change', () => this.handleDateChange());
            const today = new Date().toISOString().split('T')[0];
            reservationDate.min = today;
        }
        if (startTime) startTime.addEventListener('change', () => this.handleStartTimeChange());
        if (endTime) endTime.addEventListener('change', () => this.checkTimeConflicts());

        // Chat functionality
        const chatInput = document.getElementById('chat-input');
        const sendMessage = document.getElementById('send-message');
        if (chatInput) {
            chatInput.addEventListener('input', (e) => this.toggleSendButton(e));
            chatInput.addEventListener('keypress', (e) => this.handleChatKeypress(e));
        }
        if (sendMessage) sendMessage.addEventListener('click', () => this.sendMessage());

        // Admin tabs
        const pendingTab = document.getElementById('pending-tab');
        const approvedTab = document.getElementById('approved-tab');
        if (pendingTab) pendingTab.addEventListener('click', () => this.switchAdminTab('pending'));
        if (approvedTab) approvedTab.addEventListener('click', () => this.switchAdminTab('approved'));

        // Modal
        const modalCancel = document.getElementById('modal-cancel');
        const modalConfirm = document.getElementById('modal-confirm');
        if (modalCancel) modalCancel.addEventListener('click', () => this.hideModal());
        if (modalConfirm) modalConfirm.addEventListener('click', () => this.confirmAction());
    }

    initializeLucideIcons() {
        if (typeof lucide !== 'undefined' && lucide.createIcons) {
            lucide.createIcons();
        }
    }

    hideLoading() {
        setTimeout(() => {
            const loadingEl = document.getElementById('loading');
            if (loadingEl) {
                loadingEl.style.display = 'none';
            }
        }, 500);
    }

    // Auth methods
    switchAuthTab(tab) {
        const loginTab = document.getElementById('login-tab');
        const registerTab = document.getElementById('register-tab');
        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');

        if (!loginTab || !registerTab || !loginForm || !registerForm) return;

        loginTab.className = 'auth-tab text-muted-foreground py-1.5 px-3 text-sm font-medium transition-all';
        registerTab.className = 'auth-tab text-muted-foreground py-1.5 px-3 text-sm font-medium transition-all';

        loginForm.style.display = 'none';
        registerForm.style.display = 'none';

        if (tab === 'login') {
            loginTab.className = 'auth-tab active bg-background text-foreground shadow-sm rounded-md py-1.5 px-3 text-sm font-medium transition-all';
            loginForm.style.display = 'block';
        } else {
            registerTab.className = 'auth-tab active bg-background text-foreground shadow-sm rounded-md py-1.5 px-3 text-sm font-medium transition-all';
            registerForm.style.display = 'block';
        }
    }

    handleLogin(e) {
        e.preventDefault();
        console.log('[EduSpace] Login attempt');
        
        const email = document.getElementById('login-email').value;
        const password = document.getElementById('login-password').value;

        let mockUser;
        if (email === 'admin@edu.com') {
            mockUser = {
                id: 'admin1',
                name: 'Administrador',
                email: email,
                role: 'admin'
            };
        } else if (email === 'profesor@edu.com') {
            mockUser = {
                id: 'teacher1',
                name: 'Dr. Juan Pérez',
                email: email,
                role: 'teacher',
                subjects: ['programacion-redes', 'desarrollo-sistemas']
            };
        } else {
            const userName = email.split('@')[0].charAt(0).toUpperCase() + email.split('@')[0].slice(1);
            mockUser = {
                id: 'teacher_demo',
                name: `Prof. ${userName}`,
                email: email,
                role: 'teacher',
                subjects: ['taller', 'dibujo-tecnico']
            };
        }

        this.currentUser = mockUser;
        this.showDashboard();
    }

    async handleRegister(e) {
        e.preventDefault();
        console.log('[EduSpace] Register attempt');

        const name = document.getElementById('register-name').value.trim();
        const email = document.getElementById('register-email').value.trim();
        const password = document.getElementById('register-password').value;
        const confirmPassword = document.getElementById('register-confirm-password').value;

        const selectedSubjects = [];
        const subjectCheckboxes = document.querySelectorAll('input[name="subjects"]:checked');
        subjectCheckboxes.forEach(checkbox => {
            selectedSubjects.push(checkbox.value);
        });

        if (password !== confirmPassword) {
            alert('Las contraseñas no coinciden');
            return;
        }

        if (selectedSubjects.length === 0) {
            alert('Debes seleccionar al menos una materia');
            return;
        }

        const submitBtn = document.getElementById('register-submit');
        if (submitBtn) submitBtn.disabled = true;

        try {
            const res = await fetch('php/registro.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify({
                    name: name,
                    email: email,
                    password: password,
                    subjects: selectedSubjects,
                }),
            });

            const data = await res.json().catch(() => ({ success: false, message: 'Respuesta inválida del servidor' }));

            if (!data || data.success !== true) {
                const msg = (data && data.message) ? data.message : 'No se pudo completar el registro';
                alert(msg);
                return;
            }

            if (Array.isArray(data.warnings) && data.warnings.length > 0) {
                alert('Registro completado con advertencias:\n' + data.warnings.join('\n'));
            }

            const newUser = {
                id: String(data.userId || Date.now()),
                name: name,
                email: email,
                role: 'teacher',
                subjects: selectedSubjects,
            };

            this.currentUser = newUser;
            this.showDashboard();
        } catch (err) {
            console.error('[EduSpace] Register error', err);
            alert('Error de red o del servidor. Intenta nuevamente.');
        } finally {
            if (submitBtn) submitBtn.disabled = false;
        }
    }

    showDashboard() {
        console.log('[EduSpace] Showing dashboard for:', this.currentUser.role);
        
        const authScreen = document.getElementById('auth-screen');
        if (authScreen) authScreen.style.display = 'none';
        
        if (this.currentUser.role === 'admin') {
            const adminDashboard = document.getElementById('admin-dashboard');
            if (adminDashboard) adminDashboard.style.display = 'block';
            
            const adminName = document.getElementById('admin-name');
            if (adminName) adminName.textContent = this.currentUser.name;
            
            const adminAvatar = document.getElementById('admin-avatar');
            if (adminAvatar) adminAvatar.textContent = this.getInitials(this.currentUser.name);
            
            this.renderAdminDashboard();
        } else {
            const teacherDashboard = document.getElementById('teacher-dashboard');
            if (teacherDashboard) teacherDashboard.style.display = 'block';
            
            const welcomeTeacher = document.getElementById('welcome-teacher');
            if (welcomeTeacher) {
                const welcomeText = `Bienvenido, ${this.currentUser.name}`;
                const subjectsText = this.currentUser.subjects ? ` - ${this.formatSubjects(this.currentUser.subjects)}` : '';
                welcomeTeacher.innerHTML = `${welcomeText}<br><span class="text-xs text-muted-foreground">${subjectsText}</span>`;
            }
            
            this.switchView('classrooms');
            this.populateClassroomSelect();
            this.initializeChat();
        }

        this.initializeLucideIcons();
    }

    handleLogout() {
        console.log('[EduSpace] Logout');
        
        this.currentUser = null;
        this.currentView = 'classrooms';
        
        const teacherDashboard = document.getElementById('teacher-dashboard');
        const adminDashboard = document.getElementById('admin-dashboard');
        const authScreen = document.getElementById('auth-screen');
        
        if (teacherDashboard) teacherDashboard.style.display = 'none';
        if (adminDashboard) adminDashboard.style.display = 'none';
        if (authScreen) authScreen.style.display = 'flex';

        const loginForm = document.getElementById('login-form');
        const registerForm = document.getElementById('register-form');
        if (loginForm) loginForm.reset();
        if (registerForm) registerForm.reset();
        
        this.switchAuthTab('login');
    }

    // View management
    switchView(view) {
        console.log('[EduSpace] Switching to view:', view);
        
        this.currentView = view;

        document.querySelectorAll('.nav-button').forEach(btn => {
            btn.className = 'nav-button px-4 py-2 text-sm font-medium border-b-2 border-transparent hover:text-primary transition-colors';
        });
        
        const activeBtn = document.querySelector(`[data-view="${view}"]`);
        if (activeBtn) {
            activeBtn.className = 'nav-button active bg-primary text-primary-foreground px-4 py-2 text-sm font-medium border-b-2 border-primary transition-colors';
        }

        document.querySelectorAll('.view-content').forEach(content => {
            content.style.display = 'none';
        });

        const viewElement = document.getElementById(`${view}-view`);
        if (viewElement) viewElement.style.display = 'block';

        switch (view) {
            case 'classrooms':
                this.renderClassrooms();
                break;
            case 'reserve':
                this.setupReservationForm();
                break;
            case 'my-reservations':
                this.renderMyReservations();
                break;
            case 'chat':
                this.renderChat();
                break;
        }

        this.initializeLucideIcons();
    }

    // Classroom methods
    renderClassrooms() {
        console.log('[EduSpace] Rendering classrooms');
        
        const container = document.getElementById('classrooms-grid');
        if (!container) return;
        
        container.innerHTML = '';

        this.classrooms.forEach(classroom => {
            const isAvailable = this.isClassroomAvailable(classroom.id);
            const reservations = this.getReservationsForClassroom(classroom.id);

            const classroomCard = document.createElement('div');
            classroomCard.className = 'bg-card border border-border rounded-lg overflow-hidden shadow-sm';
            classroomCard.innerHTML = `
                <div class="relative h-48 overflow-hidden">
                    <img src="${classroom.image}" alt="${classroom.name}" class="w-full h-full object-cover">
                    <div class="absolute top-3 right-3">
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${isAvailable ? 'bg-primary text-primary-foreground' : 'bg-secondary text-secondary-foreground'}">
                            ${isAvailable ? 'Disponible' : 'Ocupada'}
                        </span>
                    </div>
                </div>
                <div class="p-6">
                    <div class="flex items-start justify-between mb-4">
                        <div>
                            <h3 class="text-lg font-medium">${classroom.name}</h3>
                            <p class="text-sm text-muted-foreground flex items-center gap-1 mt-1">
                                <i data-lucide="map-pin" class="h-3 w-3"></i>
                                ${classroom.location}
                            </p>
                        </div>
                        <div class="text-right">
                            <div class="flex items-center gap-1 text-sm text-muted-foreground">
                                <i data-lucide="users" class="h-3 w-3"></i>
                                ${classroom.capacity} personas
                            </div>
                        </div>
                    </div>
                    <div class="space-y-4">
                        <div>
                            <h4 class="text-sm font-medium mb-2 flex items-center gap-1">
                                <i data-lucide="monitor" class="h-3 w-3"></i>
                                Equipamiento
                            </h4>
                            <div class="flex flex-wrap gap-1">
                                ${classroom.equipment.map(item => `
                                    <span class="inline-flex items-center px-2 py-1 rounded-md text-xs border border-border bg-background">
                                        ${item}
                                    </span>
                                `).join('')}
                            </div>
                        </div>
                        ${reservations.length > 0 ? `
                            <div>
                                <h4 class="text-sm font-medium mb-2">Próximas reservas</h4>
                                <div class="space-y-1">
                                    ${reservations.slice(0, 2).map(reservation => `
                                        <div class="text-xs text-muted-foreground flex justify-between">
                                            <span>${reservation.date}</span>
                                            <span>${reservation.startTime} - ${reservation.endTime}</span>
                                        </div>
                                    `).join('')}
                                    ${reservations.length > 2 ? `
                                        <div class="text-xs text-muted-foreground">
                                            +${reservations.length - 2} más...
                                        </div>
                                    ` : ''}
                                </div>
                            </div>
                        ` : ''}
                        <button onclick="window.app.requestReservationForClassroom('${classroom.id}')" 
                                class="w-full ${isAvailable ? 'bg-primary text-primary-foreground hover:bg-primary/90' : 'border border-border hover:bg-accent'} py-2 px-4 rounded-md font-medium transition-colors">
                            Solicitar Reserva
                        </button>
                    </div>
                </div>
            `;
            container.appendChild(classroomCard);
        });
        
        this.initializeLucideIcons();
    }

    isClassroomAvailable(classroomId) {
        const now = new Date();
        const currentTime = now.getHours() * 60 + now.getMinutes();
        const today = now.toISOString().split('T')[0];
        
        const todayReservations = this.reservations.filter(r => 
            r.classroomId === classroomId && 
            r.date === today && 
            r.status === 'approved'
        );

        return !todayReservations.some(r => {
            const [startHour, startMin] = r.startTime.split(':').map(Number);
            const [endHour, endMin] = r.endTime.split(':').map(Number);
            const startTime = startHour * 60 + startMin;
            const endTime = endHour * 60 + endMin;
            
            return currentTime >= startTime && currentTime <= endTime;
        });
    }

    getReservationsForClassroom(classroomId) {
        const today = new Date().toISOString().split('T')[0];
        return this.reservations.filter(r => 
            r.classroomId === classroomId && 
            r.date >= today &&
            r.status !== 'rejected'
        );
    }

    requestReservationForClassroom(classroomId) {
        console.log('[EduSpace] Requesting reservation for classroom:', classroomId);
        this.selectedClassroomId = classroomId;
        this.switchView('reserve');
    }

    // Reservation form methods
    setupReservationForm() {
        console.log('[EduSpace] Setting up reservation form');
        
        this.populateClassroomSelect();
        
        if (this.selectedClassroomId) {
            const classroomSelect = document.getElementById('classroom-select');
            if (classroomSelect) {
                classroomSelect.value = this.selectedClassroomId;
                this.handleClassroomSelect({ target: { value: this.selectedClassroomId } });
            }
            this.selectedClassroomId = null;
        } else {
            this.clearReservationForm();
        }
    }

    populateClassroomSelect() {
        const select = document.getElementById('classroom-select');
        if (!select) return;
        
        select.innerHTML = '<option value="">Selecciona un gabinete</option>';
        
        this.classrooms.forEach(classroom => {
            const option = document.createElement('option');
            option.value = classroom.id;
            option.textContent = `${classroom.name} - ${classroom.location}`;
            select.appendChild(option);
        });
    }

    clearReservationForm() {
        const form = document.getElementById('reservation-form');
        if (form) form.reset();
        
        const detailsDiv = document.getElementById('classroom-details');
        if (detailsDiv) detailsDiv.style.display = 'none';
        
        const conflictAlert = document.getElementById('conflict-alert');
        if (conflictAlert) conflictAlert.style.display = 'none';
        
        const submitBtn = document.getElementById('submit-reservation');
        if (submitBtn) submitBtn.disabled = true;
        
        const startTime = document.getElementById('start-time');
        const endTime = document.getElementById('end-time');
        if (startTime) {
            startTime.disabled = true;
            startTime.innerHTML = '<option value="">Selecciona fecha primero</option>';
        }
        if (endTime) {
            endTime.disabled = true;
            endTime.innerHTML = '<option value="">Selecciona hora de inicio</option>';
        }
    }

    handleClassroomSelect(e) {
        const classroomId = e.target.value;
        const detailsDiv = document.getElementById('classroom-details');
        
        if (!classroomId || !detailsDiv) {
            if (detailsDiv) detailsDiv.style.display = 'none';
            return;
        }

        const classroom = this.classrooms.find(c => c.id === classroomId);
        if (classroom) {
            detailsDiv.innerHTML = `
                <div class="flex items-center justify-between">
                    <span class="text-sm font-medium">${classroom.name}</span>
                    <span class="inline-flex items-center px-2 py-1 rounded-md text-xs border border-border bg-background">
                        ${classroom.capacity} personas
                    </span>
                </div>
                <div class="flex flex-wrap gap-1">
                    ${classroom.equipment.map(item => `
                        <span class="inline-flex items-center px-2 py-1 rounded-md text-xs border border-border bg-background">
                            ${item}
                        </span>
                    `).join('')}
                </div>
            `;
            detailsDiv.style.display = 'block';
        }

        this.updateDateStatus();
    }

    handleDateChange() {
        const classroomId = document.getElementById('classroom-select')?.value;
        const dateInput = document.getElementById('reservation-date');
        const selectedDate = dateInput?.value;
        const startTimeSelect = document.getElementById('start-time');
        const endTimeSelect = document.getElementById('end-time');

        if (!classroomId || !selectedDate || !startTimeSelect || !endTimeSelect) {
            if (startTimeSelect) {
                startTimeSelect.disabled = true;
                startTimeSelect.innerHTML = '<option value="">Selecciona gabinete y fecha primero</option>';
            }
            if (endTimeSelect) {
                endTimeSelect.disabled = true;
                endTimeSelect.innerHTML = '<option value="">Selecciona hora de inicio</option>';
            }
            return;
        }

        const date = new Date(selectedDate + 'T12:00:00');
        const dayOfWeek = date.getDay();
        
        if (dayOfWeek === 0) {
            alert('No se pueden hacer reservas los domingos');
            dateInput.value = '';
            startTimeSelect.disabled = true;
            endTimeSelect.disabled = true;
            return;
        }

        startTimeSelect.disabled = false;
        startTimeSelect.innerHTML = '<option value="">Selecciona hora de inicio</option>';
        
        for (let hour = 7; hour <= 21; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                const option = document.createElement('option');
                option.value = timeString;
                option.textContent = timeString;
                startTimeSelect.appendChild(option);
            }
        }
        
        endTimeSelect.disabled = true;
        endTimeSelect.innerHTML = '<option value="">Selecciona hora de inicio</option>';
        
        this.updateDateStatus();
    }

    handleStartTimeChange() {
        const startTime = document.getElementById('start-time')?.value;
        const endTimeSelect = document.getElementById('end-time');

        if (!startTime || !endTimeSelect) {
            if (endTimeSelect) {
                endTimeSelect.disabled = true;
                endTimeSelect.innerHTML = '<option value="">Selecciona hora de inicio</option>';
            }
            return;
        }

        const startMinutes = this.timeToMinutes(startTime);
        const minEndMinutes = startMinutes + 60;
        const maxEndMinutes = startMinutes + 180;

        endTimeSelect.disabled = false;
        endTimeSelect.innerHTML = '<option value="">Selecciona hora de fin</option>';

        for (let hour = 7; hour <= 22; hour++) {
            for (let minute = 0; minute < 60; minute += 30) {
                const timeString = `${hour.toString().padStart(2, '0')}:${minute.toString().padStart(2, '0')}`;
                const timeMinutes = this.timeToMinutes(timeString);

                if (timeMinutes >= minEndMinutes && timeMinutes <= maxEndMinutes) {
                    const option = document.createElement('option');
                    option.value = timeString;
                    option.textContent = timeString;
                    endTimeSelect.appendChild(option);
                }
            }
        }

        this.checkTimeConflicts();
    }

    updateDateStatus() {
        const classroomId = document.getElementById("classroom-select")?.value;
        const dateInput = document.getElementById("reservation-date");
        
        if (!classroomId || !dateInput) return;

        const selectedDate = dateInput.value;
        
        // Crear o actualizar el indicador de estado de fecha
        let statusIndicator = document.getElementById("date-status-indicator");
        if (!statusIndicator) {
            statusIndicator = document.createElement("div");
            statusIndicator.id = "date-status-indicator";
            statusIndicator.className = "mt-2 p-3 rounded-lg border transition-all duration-300";
            dateInput.parentElement.insertBefore(statusIndicator, dateInput.nextSibling.nextSibling);
        }
        
        if (!selectedDate) {
            statusIndicator.style.display = "none";
            dateInput.style.borderColor = '';
            return;
        }
        
        const date = new Date(selectedDate + 'T12:00:00');
        const dayOfWeek = date.getDay();
        
        // Verificar si es domingo
        if (dayOfWeek === 0) {
            dateInput.style.borderColor = '#dc2626';
            statusIndicator.style.display = "block";
            statusIndicator.className = "mt-2 p-3 rounded-lg border border-red-500 bg-red-50 transition-all duration-300";
            statusIndicator.innerHTML = `
                <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-red-500"></div>
                    <span class="text-sm font-medium text-red-700">Fecha no disponible</span>
                </div>
                <p class="text-xs text-red-600 mt-1">No se pueden hacer reservas los domingos</p>
            `;
            return;
        }
        
        // Obtener reservas para este gabinete en esta fecha
        const dayReservations = this.reservations.filter(r => 
            r.classroomId === classroomId && 
            r.date === selectedDate &&
            r.status !== 'rejected'
        );
        
        const approvedReservations = dayReservations.filter(r => r.status === 'approved');
        const pendingReservations = dayReservations.filter(r => r.status === 'pending');
        
        // Determinar el estado del día
        if (approvedReservations.length === 0 && pendingReservations.length === 0) {
            // Día completamente disponible
            dateInput.style.borderColor = '#10b981';
            statusIndicator.style.display = "block";
            statusIndicator.className = "mt-2 p-3 rounded-lg border border-green-500 bg-green-50 transition-all duration-300";
            statusIndicator.innerHTML = `
                <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-green-500 animate-pulse"></div>
                    <span class="text-sm font-medium text-green-700">Día disponible</span>
                </div>
                <p class="text-xs text-green-600 mt-1">No hay reservas para este día en ${this.classrooms.find(c => c.id === classroomId)?.name}</p>
            `;
        } else if (pendingReservations.length > 0) {
            // Tiene reservas pendientes
            dateInput.style.borderColor = '#f59e0b';
            statusIndicator.style.display = "block";
            statusIndicator.className = "mt-2 p-3 rounded-lg border border-yellow-500 bg-yellow-50 transition-all duration-300";
            statusIndicator.innerHTML = `
                <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-yellow-500"></div>
                    <span class="text-sm font-medium text-yellow-700">Reservas pendientes</span>
                </div>
                <p class="text-xs text-yellow-600 mt-1">${pendingReservations.length} reserva(s) pendiente(s) de aprobación</p>
                <div class="mt-2 space-y-1">
                    ${pendingReservations.map(r => `
                        <div class="text-xs text-yellow-700 bg-yellow-100 px-2 py-1 rounded">
                            ${r.startTime} - ${r.endTime} (${r.teacherName})
                        </div>
                    `).join('')}
                </div>
            `;
        } else {
            // Tiene reservas aprobadas
            dateInput.style.borderColor = '#ef4444';
            statusIndicator.style.display = "block";
            statusIndicator.className = "mt-2 p-3 rounded-lg border border-red-500 bg-red-50 transition-all duration-300";
            statusIndicator.innerHTML = `
                <div class="flex items-center gap-2">
                    <div class="w-3 h-3 rounded-full bg-red-500"></div>
                    <span class="text-sm font-medium text-red-700">Día con reservas</span>
                </div>
                <p class="text-xs text-red-600 mt-1">${approvedReservations.length} reserva(s) aprobada(s)</p>
                <div class="mt-2 space-y-1">
                    ${approvedReservations.map(r => `
                        <div class="text-xs text-red-700 bg-red-100 px-2 py-1 rounded">
                            ${r.startTime} - ${r.endTime} (${r.teacherName})
                        </div>
                    `).join('')}
                </div>
            `;
        }
    }

    checkTimeConflicts() {
        const classroomId = document.getElementById('classroom-select')?.value;
        const date = document.getElementById('reservation-date')?.value;
        const startTime = document.getElementById('start-time')?.value;
        const endTime = document.getElementById('end-time')?.value;
        const submitBtn = document.getElementById('submit-reservation');
        const conflictAlert = document.getElementById('conflict-alert');
        const conflictDetails = document.getElementById('conflict-details');

        if (!classroomId || !date || !startTime || !endTime) {
            if (conflictAlert) conflictAlert.style.display = 'none';
            if (submitBtn) submitBtn.disabled = true;
            return;
        }

        const conflicts = this.findTimeConflicts(classroomId, date, startTime, endTime);
        
        if (conflicts.length > 0 && conflictAlert && conflictDetails) {
            conflictDetails.innerHTML = conflicts.map(conflict => `
                <div class="text-sm bg-destructive/10 p-2 rounded border-l-2 border-destructive/50">
                    <strong>Profesor ${conflict.teacherName}</strong> - ${conflict.startTime} a ${conflict.endTime}
                    <br />
                    <span class="text-xs text-muted-foreground">${conflict.purpose}</span>
                </div>
            `).join('');
            conflictAlert.style.display = 'block';
            if (submitBtn) submitBtn.disabled = true;
        } else {
            if (conflictAlert) conflictAlert.style.display = 'none';
            
            const startMinutes = this.timeToMinutes(startTime);
            const endMinutes = this.timeToMinutes(endTime);
            
            if (submitBtn) submitBtn.disabled = endMinutes <= startMinutes;
        }
    }

    findTimeConflicts(classroomId, date, startTime, endTime) {
        const startMinutes = this.timeToMinutes(startTime);
        const endMinutes = this.timeToMinutes(endTime);
        
        return this.reservations.filter(r => {
            if (r.classroomId !== classroomId || r.date !== date || r.status === 'rejected') {
                return false;
            }
            
            const rStartMinutes = this.timeToMinutes(r.startTime);
            const rEndMinutes = this.timeToMinutes(r.endTime);
            
            return (startMinutes < rEndMinutes && endMinutes > rStartMinutes);
        });
    }

    timeToMinutes(time) {
        const [hours, minutes] = time.split(':').map(Number);
        return hours * 60 + minutes;
    }

    handleReservationSubmit(e) {
        e.preventDefault();
        console.log('[EduSpace] Submitting reservation');
        
        const classroomId = document.getElementById('classroom-select')?.value;
        const date = document.getElementById('reservation-date')?.value;
        const startTime = document.getElementById('start-time')?.value;
        const endTime = document.getElementById('end-time')?.value;
        const purpose = document.getElementById('reservation-purpose')?.value;

        if (!classroomId || !date || !startTime || !endTime || !purpose) {
            alert('Por favor completa todos los campos');
            return;
        }

        const newReservation = {
            id: Date.now().toString(),
            classroomId: classroomId,
            userId: this.currentUser.id,
            teacherName: this.currentUser.name,
            teacherEmail: this.currentUser.email,
            date: date,
            startTime: startTime,
            endTime: endTime,
            purpose: purpose,
            status: 'pending',
            createdAt: new Date().toISOString()
        };

        this.reservations.push(newReservation);
        alert('¡Solicitud de reserva enviada exitosamente! El administrador la revisará pronto.');
        
        this.clearReservationForm();
        this.switchView('my-reservations');
    }

    // My Reservations methods
    renderMyReservations() {
        console.log('[EduSpace] Rendering my reservations');
        
        const container = document.getElementById('reservations-container');
        const noReservations = document.getElementById('no-reservations');
        
        if (!container || !noReservations) return;

        const myReservations = this.reservations.filter(r => r.userId === this.currentUser.id);

        if (myReservations.length === 0) {
            container.innerHTML = '';
            noReservations.style.display = 'block';
            return;
        }

        noReservations.style.display = 'none';
        container.innerHTML = myReservations.map(reservation => {
            const classroom = this.classrooms.find(c => c.id === reservation.classroomId);
            const statusColor = {
                'pending': 'bg-yellow-100 text-yellow-800 border-yellow-300',
                'approved': 'bg-green-100 text-green-800 border-green-300',
                'rejected': 'bg-red-100 text-red-800 border-red-300'
            }[reservation.status];

            return `
                <div class="bg-card border border-border rounded-lg p-6 shadow-sm">
                    <div class="flex items-start justify-between mb-4">
                        <div>
                            <h3 class="font-medium">${classroom?.name || 'Gabinete'}</h3>
                            <p class="text-sm text-muted-foreground">${classroom?.location || ''}</p>
                        </div>
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${statusColor}">
                            ${reservation.status === 'pending' ? 'Pendiente' : reservation.status === 'approved' ? 'Aprobada' : 'Rechazada'}
                        </span>
                    </div>
                    <div class="space-y-2 text-sm">
                        <div class="flex items-center gap-2">
                            <i data-lucide="calendar" class="h-4 w-4 text-muted-foreground"></i>
                            <span>${reservation.date}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <i data-lucide="clock" class="h-4 w-4 text-muted-foreground"></i>
                            <span>${reservation.startTime} - ${reservation.endTime}</span>
                        </div>
                        <div class="flex items-start gap-2">
                            <i data-lucide="file-text" class="h-4 w-4 text-muted-foreground mt-0.5"></i>
                            <span>${reservation.purpose}</span>
                        </div>
                    </div>
                    ${reservation.status === 'pending' ? `
                        <div class="mt-4 pt-4 border-t border-border">
                            <button onclick="window.app.showCancelModal('${reservation.id}')" 
                                    class="text-sm text-destructive hover:text-destructive/90 flex items-center gap-1">
                                <i data-lucide="x-circle" class="h-4 w-4"></i>
                                Cancelar reserva
                            </button>
                        </div>
                    ` : ''}
                </div>
            `;
        }).join('');

        const reservationCount = document.getElementById('reservation-count');
        if (reservationCount) reservationCount.textContent = `(${myReservations.length})`;
        
        this.initializeLucideIcons();
    }

    // Chat methods
    initializeChat() {
        this.renderChat();
    }

    renderChat() {
        console.log('[EduSpace] Rendering chat');
        
        const messagesContainer = document.getElementById('chat-messages');
        if (!messagesContainer) return;

        messagesContainer.innerHTML = this.messages.map(message => {
            const isCurrentUser = message.senderId === this.currentUser.id;
            return `
                <div class="flex ${isCurrentUser ? 'justify-end' : 'justify-start'}">
                    <div class="max-w-[80%]">
                        <div class="flex items-center gap-2 mb-1">
                            <span class="text-xs text-muted-foreground">${message.senderName}</span>
                            <span class="text-xs text-muted-foreground">${new Date(message.timestamp).toLocaleTimeString()}</span>
                        </div>
                        <div class="p-3 rounded-lg ${isCurrentUser ? 'bg-primary text-primary-foreground' : 'bg-muted'}">
                            ${message.content}
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        messagesContainer.scrollTop = messagesContainer.scrollHeight;
    }

    toggleSendButton(e) {
        const sendButton = document.getElementById('send-message');
        if (sendButton) {
            sendButton.disabled = !e.target.value.trim();
        }
    }

    handleChatKeypress(e) {
        if (e.key === 'Enter' && !e.shiftKey) {
            e.preventDefault();
            this.sendMessage();
        }
    }

    sendMessage() {
        const chatInput = document.getElementById('chat-input');
        if (!chatInput) return;
        
        const content = chatInput.value.trim();
        if (!content) return;

        const newMessage = {
            id: Date.now().toString(),
            senderId: this.currentUser.id,
            senderName: this.currentUser.name,
            senderRole: this.currentUser.role,
            content: content,
            timestamp: new Date().toISOString()
        };

        this.messages.push(newMessage);
        chatInput.value = '';
        
        const sendButton = document.getElementById('send-message');
        if (sendButton) sendButton.disabled = true;
        
        this.renderChat();

        // Simulate admin response
        if (this.currentUser.role === 'teacher') {
            setTimeout(() => {
                const adminResponse = {
                    id: (Date.now() + 1).toString(),
                    senderId: 'admin',
                    senderName: 'Administrador',
                    senderRole: 'admin',
                    content: 'Gracias por tu mensaje. Revisaré tu consulta y te responderé pronto.',
                    timestamp: new Date().toISOString()
                };
                this.messages.push(adminResponse);
                this.renderChat();
            }, 1000);
        }
    }

    // Admin methods
    switchAdminTab(tab) {
        const pendingTab = document.getElementById('pending-tab');
        const approvedTab = document.getElementById('approved-tab');
        const pendingContent = document.getElementById('pending-content');
        const approvedContent = document.getElementById('approved-content');

        if (!pendingTab || !approvedTab || !pendingContent || !approvedContent) return;

        pendingTab.className = 'admin-tab text-muted-foreground py-2 px-4 text-sm font-medium transition-all flex items-center justify-center gap-2';
        approvedTab.className = 'admin-tab text-muted-foreground py-2 px-4 text-sm font-medium transition-all flex items-center justify-center gap-2';

        pendingContent.style.display = 'none';
        approvedContent.style.display = 'none';

        if (tab === 'pending') {
            pendingTab.className = 'admin-tab active bg-background text-foreground shadow-sm rounded-md py-2 px-4 text-sm font-medium transition-all flex items-center justify-center gap-2';
            pendingContent.style.display = 'block';
        } else {
            approvedTab.className = 'admin-tab active bg-background text-foreground shadow-sm rounded-md py-2 px-4 text-sm font-medium transition-all flex items-center justify-center gap-2';
            approvedContent.style.display = 'block';
        }

        this.initializeLucideIcons();
    }

    renderAdminDashboard() {
        console.log('[EduSpace] Rendering admin dashboard');
        
        this.renderPendingReservations();
        this.renderApprovedReservations();
    }

    renderPendingReservations() {
        const container = document.getElementById('pending-reservations');
        const noPending = document.getElementById('no-pending');
        const pendingCount = document.getElementById('pending-count');
        
        if (!container || !noPending) return;

        const pending = this.reservations.filter(r => r.status === 'pending');

        if (pending.length === 0) {
            container.innerHTML = '';
            noPending.style.display = 'block';
            if (pendingCount) {
                pendingCount.style.display = 'none';
            }
            return;
        }

        noPending.style.display = 'none';
        if (pendingCount) {
            pendingCount.textContent = pending.length;
            pendingCount.style.display = 'inline-flex';
        }

        container.innerHTML = pending.map(reservation => {
            const classroom = this.classrooms.find(c => c.id === reservation.classroomId);
            return `
                <div class="bg-card border border-border rounded-lg p-6 shadow-sm">
                    <div class="flex items-start justify-between mb-4">
                        <div>
                            <h3 class="font-medium">${classroom?.name || 'Gabinete'} - ${classroom?.location || ''}</h3>
                            <p class="text-sm text-muted-foreground">${reservation.teacherName} (${reservation.teacherEmail})</p>
                        </div>
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-yellow-100 text-yellow-800 border border-yellow-300">
                            Pendiente
                        </span>
                    </div>
                    <div class="space-y-2 text-sm mb-4">
                        <div class="flex items-center gap-2">
                            <i data-lucide="calendar" class="h-4 w-4 text-muted-foreground"></i>
                            <span>${reservation.date}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <i data-lucide="clock" class="h-4 w-4 text-muted-foreground"></i>
                            <span>${reservation.startTime} - ${reservation.endTime}</span>
                        </div>
                        <div class="flex items-start gap-2">
                            <i data-lucide="file-text" class="h-4 w-4 text-muted-foreground mt-0.5"></i>
                            <span>${reservation.purpose}</span>
                        </div>
                    </div>
                    <div class="flex gap-2">
                        <button onclick="window.app.approveReservation('${reservation.id}')" 
                                class="flex-1 bg-primary text-primary-foreground hover:bg-primary/90 py-2 px-4 rounded-md font-medium transition-colors flex items-center justify-center gap-2">
                            <i data-lucide="check" class="h-4 w-4"></i>
                            Aprobar
                        </button>
                        <button onclick="window.app.rejectReservation('${reservation.id}')" 
                                class="flex-1 bg-destructive text-destructive-foreground hover:bg-destructive/90 py-2 px-4 rounded-md font-medium transition-colors flex items-center justify-center gap-2">
                            <i data-lucide="x" class="h-4 w-4"></i>
                            Rechazar
                        </button>
                    </div>
                </div>
            `;
        }).join('');

        this.initializeLucideIcons();
    }

    renderApprovedReservations() {
        const container = document.getElementById('approved-reservations');
        const noApproved = document.getElementById('no-approved');
        const approvedCount = document.getElementById('approved-count');
        
        if (!container || !noApproved) return;

        const approved = this.reservations.filter(r => r.status === 'approved');

        if (approved.length === 0) {
            container.innerHTML = '';
            noApproved.style.display = 'block';
            if (approvedCount) {
                approvedCount.style.display = 'none';
            }
            return;
        }

        noApproved.style.display = 'none';
        if (approvedCount) {
            approvedCount.textContent = approved.length;
            approvedCount.style.display = 'inline-flex';
        }

        container.innerHTML = approved.map(reservation => {
            const classroom = this.classrooms.find(c => c.id === reservation.classroomId);
            return `
                <div class="bg-card border border-border rounded-lg p-6 shadow-sm">
                    <div class="flex items-start justify-between mb-4">
                        <div>
                            <h3 class="font-medium">${classroom?.name || 'Gabinete'} - ${classroom?.location || ''}</h3>
                            <p class="text-sm text-muted-foreground">${reservation.teacherName} (${reservation.teacherEmail})</p>
                        </div>
                        <span class="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-green-100 text-green-800 border border-green-300">
                            Aprobada
                        </span>
                    </div>
                    <div class="space-y-2 text-sm">
                        <div class="flex items-center gap-2">
                            <i data-lucide="calendar" class="h-4 w-4 text-muted-foreground"></i>
                            <span>${reservation.date}</span>
                        </div>
                        <div class="flex items-center gap-2">
                            <i data-lucide="clock" class="h-4 w-4 text-muted-foreground"></i>
                            <span>${reservation.startTime} - ${reservation.endTime}</span>
                        </div>
                        <div class="flex items-start gap-2">
                            <i data-lucide="file-text" class="h-4 w-4 text-muted-foreground mt-0.5"></i>
                            <span>${reservation.purpose}</span>
                        </div>
                    </div>
                </div>
            `;
        }).join('');

        this.initializeLucideIcons();
    }

    approveReservation(reservationId) {
        console.log('[EduSpace] Approving reservation:', reservationId);
        
        const reservation = this.reservations.find(r => r.id === reservationId);
        if (reservation) {
            reservation.status = 'approved';
            reservation.approvedAt = new Date().toISOString();
        }
        
        this.renderAdminDashboard();
    }

    rejectReservation(reservationId) {
        console.log('[EduSpace] Rejecting reservation:', reservationId);
        
        const reservation = this.reservations.find(r => r.id === reservationId);
        if (reservation) {
            reservation.status = 'rejected';
            reservation.rejectedAt = new Date().toISOString();
        }
        
        this.renderAdminDashboard();
    }

    // Modal methods
    showCancelModal(reservationId) {
        const modal = document.getElementById('confirmation-modal');
        const modalTitle = document.getElementById('modal-title');
        const modalDescription = document.getElementById('modal-description');
        
        if (!modal || !modalTitle || !modalDescription) return;

        modalTitle.textContent = 'Cancelar reserva';
        modalDescription.textContent = '¿Estás seguro de que quieres cancelar esta reserva? Esta acción no se puede deshacer.';
        
        this.currentAction = {
            type: 'cancel',
            reservationId: reservationId
        };
        
        modal.style.display = 'flex';
    }

    hideModal() {
        const modal = document.getElementById('confirmation-modal');
        if (modal) modal.style.display = 'none';
        this.currentAction = null;
    }

    confirmAction() {
        if (this.currentAction && this.currentAction.type === 'cancel') {
            this.cancelReservation(this.currentAction.reservationId);
        }
        this.hideModal();
    }

    cancelReservation(reservationId) {
        console.log('[EduSpace] Cancelling reservation:', reservationId);
        
        this.reservations = this.reservations.filter(r => r.id !== reservationId);
        
        if (this.currentView === 'my-reservations') {
            this.renderMyReservations();
        }
        if (this.currentUser && this.currentUser.role === 'admin') {
            this.renderAdminDashboard();
        }
    }

    // Utility methods
    getInitials(name) {
        return name.split(' ').map(n => n[0]).join('').toUpperCase().substring(0, 2);
    }

    formatSubjects(subjects) {
        const subjectNames = {
            'dibujo-tecnico': 'Dibujo Técnico',
            'taller': 'Taller',
            'programacion-redes': 'Programación sobre Redes',
            'desarrollo-sistemas': 'Desarrollo de Sistemas',
            'administracion-redes': 'Administración sobre Redes'
        };
        return subjects.map(s => subjectNames[s] || s).join(', ');
    }
}

// Initialize the application
console.log('[EduSpace] DOM Content Loading');

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}

function initApp() {
    console.log('[EduSpace] Initializing application');
    try {
        const app = new EduSpaceApp();
        window.app = app;
        console.log('[EduSpace] Application initialized successfully');
    } catch (error) {
        console.error('[EduSpace] Failed to initialize:', error);
        const loadingElement = document.getElementById('loading');
        if (loadingElement) {
            loadingElement.innerHTML = `
                <div class="text-center p-8">
                    <p class="text-red-600 mb-4">Error al cargar la aplicación</p>
                    <p class="text-sm text-gray-600">Por favor, recarga la página</p>
                    <p class="text-xs text-gray-400 mt-2">${error.message}</p>
                </div>
            `;
        }
    }
}
