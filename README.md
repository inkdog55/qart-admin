# Qart Admin Dashboard (큐아트 관리자 대시보드)

![React](https://img.shields.io/badge/React-18.2.0-blue)
![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-1.9.3-purple)

Qart Admin Dashboard는 Qart 플랫폼을 위한 중앙 관리 시스템입니다. 관리자가 사용자 계정을 관리하고, 자격을 검증하며, 콘텐츠를 큐레이팅하고, 운영 지표를 효율적으로 모니터링할 수 있도록 지원합니다.

## 🚀 주요 기능

* **통합 사용자 관리**: 일반 개인 회원, 작가, 갤러리를 관리합니다. 작가/갤러리 신청 승인 및 사용자 세부 정보를 업데이트할 수 있습니다.
* **검증 및 인증 (KYC & QCoA)**: KYC(Know Your Customer) 제출 서류를 검토하고 승인합니다. Qart 진품 보증서(QCoA) 기록을 발급하고 관리합니다.
* **콘텐츠 및 플랫폼 큐레이션**: 
  * 새로운 작품과 작가를 등록합니다.
  * 플랫폼 배너(메인, 마켓플레이스, 플랫폼Q)를 설정하고 수정합니다.
  * 특별 전시(아트톡!, 경매 등)를 구성합니다.
* **고객 지원 시스템**: 사용자 문의(1:1 문의)를 처리하고 플랫폼 전체 공지사항 및 FAQ를 게시합니다.
* **리치 텍스트 편집기**: React-Quill이 통합되어 이미지 첨부를 포함한 공지사항, 서비스 이용약관, 뉴스 기사 등을 쉽게 작성할 수 있습니다.

## 🛠️ 기술 스택

* **프론트엔드**: React (v18), React Router, Styled-components, Styled-reset.
* **상태 관리**: Redux Toolkit, Redux-Persist.
* **에디터/UI 컴포넌트**: React-Quill (이미지 리사이즈 포맷 지원), React-Calendar, React-Slick.
* **유틸리티**: Axios (API 연동), DOMPurify (보안/XSS 방지), Date-Fns.

## 📦 시작하기

### 필요 조건

* Node.js (v14 이상 권장)
* npm 또는 yarn

### 설치 방법

1. 저장소 클론 (Clone)
   ```bash
   git clone https://github.com/inkdog55/qart-admin.git
   ```
2. 프로젝트 디렉토리로 이동
   ```bash
   cd qart-admin
   ```
3. 패키지 의존성 설치
   ```bash
   npm install
   ```
4. 개발 서버 실행
   ```bash
   npm start
   ```
