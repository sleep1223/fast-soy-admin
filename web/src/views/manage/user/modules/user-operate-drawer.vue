<script setup lang="ts">
import { computed, ref, watch } from 'vue';

import { jsonClone } from '@sa/utils';
import { statusTypeOptions, userGenderOptions } from '@/constants/business';
import { fetchAddUser, fetchGetRoleList, fetchUpdateUser } from '@/service/api';
import { useFormRules, useNaiveForm } from '@/hooks/common/form';
import { $t } from '@/locales';

defineOptions({
  name: 'UserOperateDrawer'
});

interface Props {
  /** the type of operation */
  operateType: NaiveUI.TableOperateType;
  /** the edit row data */
  rowData?: Api.SystemManage.User | null;
}

const props = defineProps<Props>();

interface Emits {
  (e: 'submitted'): void;
}

const emit = defineEmits<Emits>();

const visible = defineModel<boolean>('visible', {
  default: false
});

const { formRef, validate, restoreValidation } = useNaiveForm();
const { defaultRequiredRule, formRules } = useFormRules();

const title = computed(() => {
  const titles: Record<NaiveUI.TableOperateType, string> = {
    add: $t('page.manage.user.addUser'),
    edit: $t('page.manage.user.editUser')
  };
  return titles[props.operateType];
});

type Model = Pick<
  Api.SystemManage.User,
  'userName' | 'password' | 'userGender' | 'nickName' | 'userPhone' | 'userEmail' | 'byUserRoleCodeList' | 'statusType'
>;

const model = ref(createDefaultModel());

function createDefaultModel(): Model {
  return {
    userName: '',
    password: '',
    userGender: '3',
    nickName: '',
    userPhone: '',
    userEmail: '',
    byUserRoleCodeList: ['R_USER'],
    statusType: '1'
  };
}

type RuleKey = Extract<
  keyof Api.SystemManage.UserUpdateParams,
  'userName' | 'password' | 'nickName' | 'statusType' | 'byUserRoleCodeList'
>;

const rules = computed<Record<RuleKey, App.Global.FormRule | App.Global.FormRule[]>>(() => {
  const isAdd = props.operateType === 'add';
  return {
    userName: formRules.userName,
    password: isAdd ? defaultRequiredRule : {},
    nickName: isAdd ? defaultRequiredRule : {},
    statusType: defaultRequiredRule,
    byUserRoleCodeList: {
      required: true,
      validator: (_rule, value) => Array.isArray(value) && value.length > 0,
      message: $t('form.required'),
      trigger: 'change'
    }
  };
});

/** the enabled role options */
const roleOptions = ref<CommonType.Option<string>[]>([]);

async function getRoleOptions() {
  const { error, data } = await fetchGetRoleList({ size: 1000, statusType: '1' });

  if (!error) {
    const options = data.records.map(item => ({
      label: item.roleName,
      value: item.roleCode
    }));
    roleOptions.value = options;
  }
}

function handleInitModel() {
  model.value = createDefaultModel();

  if (props.operateType === 'edit' && props.rowData) {
    Object.assign(model.value, jsonClone(props.rowData));
    // 编辑时清空密码，不填则不修改
    model.value.password = '';
  }
}

function closeDrawer() {
  visible.value = false;
}

function buildSubmitPayload(isEdit: true): Api.SystemManage.UserUpdateParams;
function buildSubmitPayload(isEdit: false): Api.SystemManage.UserAddParams;
function buildSubmitPayload(isEdit: boolean) {
  const payload: Record<string, unknown> = {};
  const nullableContactFields = new Set(['userEmail', 'userPhone']);

  for (const [key, value] of Object.entries(model.value)) {
    if (key === 'password' && isEdit && value === '') {
      continue;
    }

    if (nullableContactFields.has(key)) {
      payload[key] = value === '' ? null : value;
      continue;
    }

    if (isEdit && (value === '' || value === null)) {
      continue;
    }

    payload[key] = value;
  }

  return payload;
}

async function handleSubmit() {
  await validate();

  if (props.operateType === 'add') {
    const { error } = await fetchAddUser(buildSubmitPayload(false));
    if (error) return;
    window.$message?.success($t('common.addSuccess'));
  } else if (props.operateType === 'edit') {
    const { error } = await fetchUpdateUser(buildSubmitPayload(true));
    if (error) return;
    window.$message?.success($t('common.updateSuccess'));
  }

  closeDrawer();
  emit('submitted');
}

watch(visible, () => {
  if (visible.value) {
    handleInitModel();
    restoreValidation();
    getRoleOptions();
  }
});
</script>

<template>
  <NDrawer v-model:show="visible" display-directive="show" :width="360">
    <NDrawerContent :title="title" :native-scrollbar="false" closable>
      <NForm ref="formRef" :model="model" :rules="rules">
        <NFormItem :label="$t('page.manage.user.userName')" path="userName">
          <NInput
            v-model:value="model.userName"
            :placeholder="$t('page.manage.user.form.userName')"
            :on-update-value="
              (value: string) => {
                model.nickName = value;
              }
            "
          />
        </NFormItem>
        <NFormItem :label="$t('page.manage.user.password')" path="password">
          <NInput
            v-model:value="model.password"
            type="password"
            show-password-on="click"
            :placeholder="
              operateType === 'edit'
                ? $t('page.manage.user.form.passwordEditHint')
                : $t('page.manage.user.form.password')
            "
          />
        </NFormItem>
        <NFormItem :label="$t('page.manage.user.userGender')" path="userGender">
          <NRadioGroup v-model:value="model.userGender">
            <NRadio v-for="item in userGenderOptions" :key="item.value" :value="item.value" :label="$t(item.label)" />
          </NRadioGroup>
        </NFormItem>
        <NFormItem :label="$t('page.manage.user.nickName')" path="nickName">
          <NInput v-model:value="model.nickName" :placeholder="$t('page.manage.user.form.nickName')" />
        </NFormItem>
        <NFormItem :label="$t('page.manage.user.userPhone')" path="userPhone">
          <NInput v-model:value="model.userPhone" :placeholder="$t('page.manage.user.form.userPhone')" />
        </NFormItem>
        <NFormItem :label="$t('page.manage.user.userEmail')" path="userEmail">
          <NInput v-model:value="model.userEmail" :placeholder="$t('page.manage.user.form.userEmail')" />
        </NFormItem>
        <NFormItem :label="$t('page.manage.user.userRole')" path="byUserRoleCodeList">
          <NSelect
            v-model:value="model.byUserRoleCodeList"
            multiple
            filterable
            clearable
            :options="roleOptions"
            :placeholder="$t('page.manage.user.form.userRole')"
          />
        </NFormItem>
        <NFormItem :label="$t('page.manage.user.userStatusType')" path="statusType">
          <NRadioGroup v-model:value="model.statusType">
            <NRadio v-for="item in statusTypeOptions" :key="item.value" :value="item.value" :label="$t(item.label)" />
          </NRadioGroup>
        </NFormItem>
      </NForm>
      <template #footer>
        <NSpace :size="16">
          <NButton @click="closeDrawer">{{ $t('common.cancel') }}</NButton>
          <NButton type="primary" @click="handleSubmit">{{ $t('common.confirm') }}</NButton>
        </NSpace>
      </template>
    </NDrawerContent>
  </NDrawer>
</template>

<style scoped></style>
