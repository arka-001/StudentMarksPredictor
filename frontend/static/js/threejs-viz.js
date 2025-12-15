// Three.js 3D Student Visualization
let scene, camera, renderer, controls;
let studentSpheres = [];

function init3DVisualization() {
    const container = document.getElementById('threejs-container');
    if (!container) {
        console.error('Three.js container not found');
        return;
    }

    // Clear existing
    container.innerHTML = '';

    // Scene
    scene = new THREE.Scene();
    scene.background = new THREE.Color(0x0f172a);
    scene.fog = new THREE.Fog(0x0f172a, 20, 50);

    // Camera
    const width = container.clientWidth;
    const height = container.clientHeight;
    camera = new THREE.PerspectiveCamera(60, width / height, 0.1, 100);
    camera.position.set(12, 10, 12);

    // Renderer
    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Lights
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const pointLight1 = new THREE.PointLight(0x6366f1, 1);
    pointLight1.position.set(10, 10, 10);
    scene.add(pointLight1);

    const pointLight2 = new THREE.PointLight(0xec4899, 1);
    pointLight2.position.set(-10, 5, -10);
    scene.add(pointLight2);

    // Grid
    const gridHelper = new THREE.GridHelper(20, 20, 0x6366f1, 0x1e293b);
    gridHelper.position.y = -0.5;
    scene.add(gridHelper);

    // Axes
    const axesHelper = new THREE.AxesHelper(10);
    scene.add(axesHelper);

    // Full orbital controls
    let mouseDown = false;
    let rightMouseDown = false;
    let mouseX = 0;
    let mouseY = 0;
    let targetPosition = new THREE.Vector3(0, 0, 0); // Camera looks at this point

    renderer.domElement.addEventListener('mousedown', (e) => {
        if (e.button === 0) { // Left click
            mouseDown = true;
        } else if (e.button === 2) { // Right click
            rightMouseDown = true;
        }
        mouseX = e.clientX;
        mouseY = e.clientY;
        e.preventDefault();
    });

    renderer.domElement.addEventListener('mousemove', (e) => {
        if (!mouseDown && !rightMouseDown) return;

        const deltaX = e.clientX - mouseX;
        const deltaY = e.clientY - mouseY;

        if (mouseDown) {
            // LEFT MOUSE: Orbital rotation around target
            const rotSpeed = 0.005;

            // Horizontal rotation (left/right)
            const axis = new THREE.Vector3(0, 1, 0);
            const angle = -deltaX * rotSpeed;
            const offset = camera.position.clone().sub(targetPosition);
            offset.applyAxisAngle(axis, angle);
            camera.position.copy(targetPosition).add(offset);

            // Vertical rotation (up/down) - rotate around horizontal axis
            const horizontalAxis = new THREE.Vector3(1, 0, 0);
            const verticalAngle = -deltaY * rotSpeed;
            const currentOffset = camera.position.clone().sub(targetPosition);
            currentOffset.applyAxisAngle(horizontalAxis, verticalAngle);

            // Limit vertical angle to prevent flipping
            const verticalLimit = Math.PI / 2 - 0.1; // 89 degrees
            const currentAngle = Math.acos(currentOffset.y / currentOffset.length());
            if (currentAngle > 0.1 && currentAngle < Math.PI - 0.1) {
                camera.position.copy(targetPosition).add(currentOffset);
            }
        } else if (rightMouseDown) {
            // RIGHT MOUSE: Pan (move target and camera together)
            const panSpeed = 0.02;

            // Get camera's right and up vectors
            const cameraRight = new THREE.Vector3();
            const cameraUp = new THREE.Vector3();
            camera.getWorldDirection(new THREE.Vector3());
            cameraRight.setFromMatrixColumn(camera.matrix, 0); // Right vector
            cameraUp.setFromMatrixColumn(camera.matrix, 1); // Up vector

            // Move both camera and target
            const panX = cameraRight.multiplyScalar(-deltaX * panSpeed);
            const panY = cameraUp.multiplyScalar(deltaY * panSpeed);

            camera.position.add(panX).add(panY);
            targetPosition.add(panX).add(panY);
        }

        mouseX = e.clientX;
        mouseY = e.clientY;
        camera.lookAt(targetPosition);
    });

    renderer.domElement.addEventListener('mouseup', (e) => {
        if (e.button === 0) mouseDown = false;
        if (e.button === 2) rightMouseDown = false;
    });

    // Disable context menu on right click
    renderer.domElement.addEventListener('contextmenu', (e) => {
        e.preventDefault();
        return false;
    });

    renderer.domElement.addEventListener('wheel', (e) => {
        e.preventDefault();
        e.stopPropagation();
        e.stopImmediatePropagation();

        // Zoom by moving camera closer/farther from target
        const zoomSpeed = 0.1;
        const direction = camera.position.clone().sub(targetPosition).normalize();
        const distance = camera.position.distanceTo(targetPosition);

        if (e.deltaY > 0 && distance < 50) { // Zoom out
            camera.position.add(direction.multiplyScalar(zoomSpeed));
        } else if (e.deltaY < 0 && distance > 5) { // Zoom in
            camera.position.sub(direction.multiplyScalar(zoomSpeed));
        }

        camera.lookAt(targetPosition);
        return false;
    }, { passive: false, capture: true });

    // Raycaster for clicking
    const raycaster = new THREE.Raycaster();
    const mouse = new THREE.Vector2();

    renderer.domElement.addEventListener('click', (event) => {
        const rect = renderer.domElement.getBoundingClientRect();
        mouse.x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
        mouse.y = -((event.clientY - rect.top) / rect.height) * 2 + 1;

        raycaster.setFromCamera(mouse, camera);
        const intersects = raycaster.intersectObjects(studentSpheres);

        if (intersects.length > 0) {
            const sphere = intersects[0].object;
            if (sphere.userData) {
                showStudentInfo(sphere.userData);
            }
        }
    });

    // Animation loop
    function animate() {
        requestAnimationFrame(animate);

        // Auto-rotation disabled - only rotate on mouse drag

        // Pulse spheres
        studentSpheres.forEach(sphere => {
            const scale = 1 + Math.sin(Date.now() * 0.001 + sphere.userData.index * 0.5) * 0.1;
            sphere.scale.set(scale, scale, scale);
        });

        camera.lookAt(targetPosition);
        renderer.render(scene, camera);
    }
    animate();

    // Resize handler
    window.addEventListener('resize', () => {
        if (!container) return;
        camera.aspect = container.clientWidth / container.clientHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(container.clientWidth, container.clientHeight);
    });
}

function renderStudents3D(students, prediction = null) {
    if (!scene) {
        init3DVisualization();
        if (!scene) return;
    }

    // Clear old spheres
    studentSpheres.forEach(s => scene.remove(s));
    studentSpheres = [];

    // Create student spheres
    students.forEach((student, index) => {
        const x = (student.study_hours - 5) * 1.5;  // Center around 5 hours
        const y = (student.marks - 50) * 0.08;       // Marks as height
        const z = (student.attendance - 75) * 0.1;   // Center around 75%

        // Color based on category
        let color;
        if (student.marks >= 85) color = 0x22c55e;      // Green - Advanced
        else if (student.marks >= 60) color = 0xeab308; // Yellow - Intermediate
        else color = 0xef4444;                          // Red - Basic

        const geometry = new THREE.SphereGeometry(0.3, 16, 16);
        const material = new THREE.MeshStandardMaterial({
            color: color,
            emissive: color,
            emissiveIntensity: 0.2,
            metalness: 0.5,
            roughness: 0.3
        });

        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.set(x, y, z);
        sphere.userData = {
            index: index,
            hours: student.study_hours,
            attendance: student.attendance,
            assignments: student.assignments_completed || 0,
            marks: student.marks,
            isPrediction: false
        };

        scene.add(sphere);
        studentSpheres.push(sphere);
    });

    // Add prediction sphere (larger, pink, glowing)
    if (prediction) {
        const x = (prediction.hours - 5) * 1.5;
        const y = (prediction.marks - 50) * 0.08;
        const z = (prediction.attendance - 75) * 0.1;

        const geometry = new THREE.SphereGeometry(0.5, 32, 32);
        const material = new THREE.MeshStandardMaterial({
            color: 0xec4899,
            emissive: 0xec4899,
            emissiveIntensity: 0.5,
            metalness: 0.8,
            roughness: 0.2
        });

        const sphere = new THREE.Mesh(geometry, material);
        sphere.position.set(x, y, z);
        sphere.userData = {
            hours: prediction.hours,
            attendance: prediction.attendance,
            assignments: prediction.assignments,
            marks: prediction.marks,
            isPrediction: true
        };

        scene.add(sphere);
        studentSpheres.push(sphere);

        // Add glowing ring around prediction
        const ringGeometry = new THREE.TorusGeometry(0.7, 0.05, 16, 32);
        const ringMaterial = new THREE.MeshBasicMaterial({ color: 0xec4899 });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.position.copy(sphere.position);
        ring.rotation.x = Math.PI / 2;
        scene.add(ring);
    }

    // Add axis labels
    addAxisLabels();
}

function addAxisLabels() {
    // Create text sprites using canvas (no FontLoader needed)
    const createTextLabel = (text, position, color) => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 256;
        canvas.height = 64;

        context.fillStyle = color;
        context.font = 'Bold 20px Arial';
        context.textAlign = 'center';
        context.fillText(text, 128, 40);

        const texture = new THREE.CanvasTexture(canvas);
        const material = new THREE.SpriteMaterial({ map: texture, transparent: true });
        const sprite = new THREE.Sprite(material);
        sprite.position.copy(position);
        sprite.scale.set(3, 0.75, 1);
        scene.add(sprite);
    };

    createTextLabel('Study Hours →', new THREE.Vector3(8, -1, 0), '#818cf8');
    createTextLabel('← Marks', new THREE.Vector3(-1, 6, 0), '#22c55e');
    createTextLabel('Attendance →', new THREE.Vector3(0, -1, 5), '#f472b6');
}

function showStudentInfo(data) {
    const category = data.marks >= 85 ? 'Advanced' : data.marks >= 60 ? 'Intermediate' : 'Basic';
    const emoji = data.isPrediction ? '💖' : (data.marks >= 85 ? '🟢' : data.marks >= 60 ? '🟡' : '🔴');

    Swal.fire({
        title: data.isPrediction ? '💖 Your Prediction' : `${emoji} Student Data`,
        html: `
            <div style="text-align: left; font-size: 1rem;">
                <p><strong>📚 Study Hours:</strong> ${data.hours}h/day</p>
                <p><strong>📅 Attendance:</strong> ${data.attendance}%</p>
                <p><strong>📝 Assignments:</strong> ${data.assignments}</p>
                <p><strong>📊 Marks:</strong> ${data.marks}%</p>
                <p><strong>🎯 Category:</strong> ${category}</p>
            </div>
        `,
        icon: 'info',
        background: '#0f172a',
        color: '#fff',
        confirmButtonColor: '#6366f1'
    });
}
