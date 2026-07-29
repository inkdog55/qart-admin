import styled from 'styled-components'

export const StyledDiv = styled.div`
  .admin-platformq .admin-table-header li:first-child,
  .admin-platformq .admin-table-item li:first-child {
    width: 200px;
  }
  .admin-platformq .admin-table-header li:nth-child(2),
  .admin-platformq .admin-table-item li:nth-child(2) {
    width: 400px;
  }
  .admin-platformq .admin-table-header li:nth-child(3),
  .admin-platformq .admin-table-item li:nth-child(3) {
    width: 300px;
  }

  .admin-platformq .admin-table-header li:nth-child(4),
  .admin-platformq .admin-table-item li:nth-child(4) {
    width:350px;
    display: -webkit-box;
    -webkit-line-clamp: 5;
    -webkit-box-orient: vertical;
    overflow: hidden;
    margin: auto auto;
  }
  .admin-platformq .admin-table-header li:nth-child(5),
  .admin-platformq .admin-table-item li:nth-child(5) {
    width: 300px;
  }
`;