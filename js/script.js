// 1. Tóm lấy các phần tử HTML thông qua ID
        const taskForm = document.getElementById('addTaskForm');
        const taskInput = document.getElementById('taskInput');
        const taskError = document.getElementById('taskError');

        // 2. Lắng nghe sự kiện khi người dùng bấm nút "Add" (Submit form)
        taskForm.addEventListener('submit', function(event) {
            // Ngăn không cho trình duyệt tải lại trang (hành động mặc định của Form)
            event.preventDefault();

            // Lấy nội dung người dùng vừa nhập và xóa khoảng trắng ở 2 đầu (hàm trim)
            const taskName = taskInput.value.trim();

            // 3. Bắt đầu kiểm tra logic (Validation)
            if (taskName === "") {
                // Lỗi 1: Bỏ trống
                showError("Vui lòng không để trống tên Task!");
            } 
            else if (taskName.length > 100) {
                // Lỗi 2: Vượt quá 100 kí tự (Theo đúng yêu cầu đề thi)
                showError("Tên Task quá dài! Không được vượt quá 100 kí tự.");
            } 
            else {
    clearError();

    // Lưu task vào localStorage
    let tasks = JSON.parse(localStorage.getItem('tasks')) || [];
    tasks.push(taskName);
    localStorage.setItem('tasks', JSON.stringify(tasks));

    // Thêm task lên giao diện
    const taskList = document.getElementById('taskList');

  if (taskList) {
    taskList.innerHTML += `
<article class="card card-task shadow-sm mb-3 w-100">
    <div class="card-body d-flex justify-content-between align-items-center py-3">
        <div style="width: 30%;">
            <small class="text-muted d-block">Task</small>
            <span class="fw-bold">${taskName}</span>
        </div>

        <div style="width: 30%;">
            <small class="text-muted d-block">Priority</small>
            <span class="fw-bold text-danger">High</span>
        </div>

        <div style="width: 20%;">
            <span class="badge bg-light text-dark border px-3 py-2 rounded-pill">
                To Do
            </span>
        </div>
    
        <div>
            <button class="btn icon-btn me-2">&#128221;</button>
            <button class="btn icon-btn text-danger">&#128465;</button>
        </div>
    </div>
</article>
`;
}

    alert("Thêm Task thành công: " + taskName);

    // Xóa nội dung input
    taskInput.value = "";

    // Đóng modal
    const modalElement = document.getElementById('addTaskModal');
    const modal = bootstrap.Modal.getInstance(modalElement);

    if (modal) {
        modal.hide();
    }
}
        });

        // --- Các hàm hỗ trợ ---

        // Hàm hiển thị lỗi
        function showError(message) {
            taskInput.classList.add('is-invalid'); // Class của Bootstrap làm ô input có viền đỏ
            taskError.textContent = message;       // Nhét chữ lỗi vào thẻ div
            taskError.classList.remove('d-none');  // Bỏ class d-none (hiển thị div lên)
        }

        // Hàm xóa trạng thái lỗi
        function clearError() {
            taskInput.classList.remove('is-invalid');
            taskError.textContent = "";
            taskError.classList.add('d-none');
        }

        // Tùy chọn nâng cao: Ẩn lỗi ngay khi người dùng bắt đầu gõ lại vào ô input
        taskInput.addEventListener('input', function() {
            clearError();
        });