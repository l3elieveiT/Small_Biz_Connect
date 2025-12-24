function marketApp() {
    return {
        step: 'welcome',
        loading: false,
        showConfirm: false,
        selectedItem: null,
        authError: '',
        errorField: '',
        shakeTrigger: false,
        
        usersDatabase: [
            { name: 'ไทยสร้างไทย แอดมิน', phone: '0812345678', password: '1234', orders: [] }
        ],
        
        formData: { name: '', phone: '', password: '' },
        currentUser: { name: '', phone: '', orders: [] },
        
        products: [
            { id: 1, name: 'ข้าวสารขาวคัดพิเศษ 50kg', category: 'ข้าวสาร', price: 850, timeLeft: '2 ชม.' },
            { id: 2, name: 'น้ำมันปาล์ม ยกหีบ (12 ขวด)', category: 'วัตถุดิบครัว', price: 420, timeLeft: '5 ชม.' },
            { id: 3, name: 'เนื้อหมูสด แพ็ค 5kg', category: 'สด', price: 740, timeLeft: '8 ชม.' }
        ],

        nextStep(s) {
            this.authError = '';
            this.errorField = '';
            this.shakeTrigger = false;
            this.loading = true;
            setTimeout(() => {
                this.step = s;
                this.loading = false;
                window.scrollTo(0, 0);
            }, 500);
        },

        triggerError(field, msg) {
            this.errorField = field;
            this.authError = msg;
            this.shakeTrigger = false;
            setTimeout(() => { this.shakeTrigger = true; }, 10);
        },

        handleAuth() {
            this.authError = '';
            this.shakeTrigger = false;

            // 1. ตรวจสอบชื่อ (เฉพาะหน้าสมัคร)
            if (this.step === 'register') {
                if (!this.formData.name || !this.formData.name.includes(' ') || this.formData.name.trim().split(' ').length < 2) {
                    this.triggerError('name', 'กรุณากรอกทั้ง ชื่อ และ นามสกุล');
                    return;
                }
            }

            // 2. ตรวจสอบเบอร์โทร
            if (this.formData.phone.length !== 10) {
                this.triggerError('phone', 'กรุณากรอกเบอร์โทรศัพท์ให้ครบ 10 หลัก');
                return;
            }

            let existingUser = this.usersDatabase.find(u => u.phone === this.formData.phone);

            if (this.step === 'register') {
                if (existingUser) {
                    this.triggerError('phone', 'เบอร์โทรศัพท์นี้ถูกใช้สมัครไปแล้ว');
                    return;
                }
                if (this.formData.password.length < 4) {
                    this.triggerError('password', 'กรุณาตั้งรหัสผ่านอย่างน้อย 4 ตัว');
                    return;
                }
                let newUser = { ...this.formData, orders: [] };
                this.usersDatabase.push(newUser);
                this.currentUser = newUser;
                this.nextStep('browse');
            } else {
                // LOGIN CASE
                if (!existingUser) {
                    this.triggerError('phone', 'ไม่พบเบอร์โทรศัพท์นี้ในระบบ');
                    return;
                }
                if (existingUser.password !== this.formData.password) {
                    this.triggerError('password', 'รหัสผ่านไม่ถูกต้อง');
                    return;
                }
                this.currentUser = existingUser;
                this.nextStep('browse');
            }
        },

        isBooked(productId) {
            return this.currentUser.orders.some(order => order.id === productId);
        },

        openConfirm(item) {
            if (this.isBooked(item.id)) return;
            this.selectedItem = item;
            this.showConfirm = true;
        },

        confirmOrder() {
            this.showConfirm = false;
            this.loading = true;
            setTimeout(() => {
                if (!this.isBooked(this.selectedItem.id)) {
                    this.currentUser.orders.push(this.selectedItem);
                    let userInDb = this.usersDatabase.find(u => u.phone === this.currentUser.phone);
                    if (userInDb) userInDb.orders = [...this.currentUser.orders];
                }
                this.loading = false;
                this.step = 'orders';
            }, 800);
        },

        logout() {
            this.loading = true;
            setTimeout(() => {
                this.formData = { name: '', phone: '', password: '' };
                this.currentUser = { name: '', phone: '', orders: [] };
                this.step = 'welcome';
                this.loading = false;
                window.scrollTo(0, 0);
            }, 600);
        }
    }
}