// 제품그룹 (Product Group) 인터페이스
export interface ProductGroup {
    id: string;
    name: string;
    description?: string;
}

// 창고 (Warehouse) 인터페이스
export interface Warehouse {
    id: string;
    name: string;      // 창고명
    location: string;  // 창고위치
    manager: string;   // 담당자
    email: string;     // E-mail
    remarks: string;   // 비고
}

// 출고처 (Customer) 인터페이스
export interface Customer {
    id: string;
    douzoneNumber: string;      // 더존번호
    name: string;               // 이름(출고처명)
    contact: string;            // 연락처
    email: string;              // 이메일
    address: string;            // 주소
    businessNumber: string;     // 사업자번호
    representativeName: string;  // 대표명
    mobilePhone: string;        // 핸드폰
    remarks: string;            // 비고
}

// 품목 (Item) 인터페이스
export interface Item {
    id: string;
    name: string; // 품명
    group: string; // 제품그룹
    warehouse: string; // 창고 (기본값: "비트본사")
    partNumber: string; // 품번
    quantity: number; // 현재고
    price: number; // 가격
    remarks: string; // 비고
}

// 거래 (Transaction) 인터페이스
export interface Transaction {
    id: string;
    itemId: string;
    itemName: string; // 검색 편의를 위해 추가
    type: 'IN' | 'OUT'; // 입고 | 출고
    warehouse: string; // 창고
    quantity: number;
    date: string; // ISO date string
    target?: string; // 출고처 (출고시만)
    remarks: string; // 비고
}

// 임대 (Rental) 인터페이스
export interface Rental {
    id: string;
    type: string; // 구분 (직원, 일반인)
    ho: string; // 호수 (고정)
    area: string; // 면적 (고정)
    tenantName: string; // 상호/성명
    contact: string; // 연락처
    email: string; // 이메일
    rentalType: string; // 임대형태 (월세, 전세, 반전세)
    deposit: number; // 보증금
    monthlyRent: number; // 월임대료
    maintenanceFee: number; // 월관리비
    parkingFee: number; // 주차비
    paymentDate: string; // 입금날짜
    contractStartDate: string; // 계약시작일
    contractEndDate: string; // 계약종료일
    remarks: string; // 비고
}

// 장비 (Equipment) 인터페이스
export interface Equipment {
    id: string;
    name: string;             // 장비명
    group: string;            // 제품그룹
    managementNumber: string; // 관리번호
    serialNumber: string;     // 고유번호
    userName: string;         // 사용자
    purchaseDate: string;     // 구입일
    price: string;            // 가격
    vendor: string;           // 구입처
    status: string;           // 상태 (정상, 수리중, 폐기 등)
    remarks: string;          // 비고
}

// 주문 (Order) 인터페이스 - 비트몰(닥터비트 온라인몰) 자재 출고 신청
export interface Order {
    id: string;
    orderDate: string;        // 주문일자 (엑셀의 출고일자)
    customerCode: string;     // 거래처코드 (더존번호)
    customerName: string;     // 거래처명
    bizNumber: string;        // 사업자번호
    partNumber: string;       // 품번
    productName: string;      // 품명
    quantity: number;         // 수량 (엑셀의 출고수량)
    salesUnitPrice: number;   // 매출단가
    salesAmount?: number;     // 매출금액 (업로드 원본 값, 없으면 다운로드 시 계산)
    vat?: number;             // 부가세 (업로드 원본 값, 없으면 다운로드 시 계산)
    paymentType: string;      // 결제구분
    email: string;            // 이메일
    contact: string;          // 연락처
    address: string;          // 주소 (엑셀의 배송처)
    status: '미처리' | '출고완료'; // 처리상태
    shippedWarehouse: string; // 출고 창고 (출고신청 처리된 창고)
    uploadBatch: string;      // 업로드 묶음 식별자 (개별입력은 'manual')
    remarks: string;          // 비고
}

// 장비 이력 로그 (EquipmentLog) 인터페이스
export interface EquipmentLog {
    id: string;
    equipmentId: string;      // 장비(Equipments 리스트) ID
    changeType: string;       // 변경분류 (사용자 변경, 상태 변경 등)
    changeDate: string;       // 변경일시
    oldValue: string;         // 이전값
    newValue: string;         // 새값
    remarks: string;          // 비고
}

// 업무 사이트 계정 (SiteAccount) 인터페이스 — 비밀번호·보안 메모는 암호문으로만 보관
export interface SiteAccount {
    id: string;
    title: string;             // 서비스명
    category: string;          // 카테고리
    description: string;       // 내용
    url: string;               // 접근 URL
    loginId: string;           // ID
    passwordEnc: string;       // 비밀번호 암호문
    secretNoteEnc: string;     // 보안 메모 암호문 (2단계 인증·보안 질문 등)
    owner: string;             // 담당자 이메일
    viewers: string[];         // 볼 수 있는 사용자 이메일
    rotationDays: number;      // 비밀번호 변경 주기(일)
    passwordChangedAt: string; // 비밀번호 변경일 (YYYY-MM-DD)
    status: '사용' | '중지';
    updatedBy: string;         // 마지막 수정자 이메일
}
