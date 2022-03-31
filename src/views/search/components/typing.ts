/* 菜单Item类型 */
export interface dropdownItemType {
  label: string;
  key: string | number;
  disabled?: true;
  icon?: () => void;
}
