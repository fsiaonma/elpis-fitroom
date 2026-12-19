module.exports = {
  model: 'dashboard',
  name: 'FitRoom 方案后台',
  menu: [
    {
      key: 'projects',
      name: '改造方案与订单管理',
      menuType: 'module',
      moduleType: 'schema',
      schemaConfig: {
        api: '/api/fitroom/manage',
        schema: {
          type: 'object',
          properties: {
            id: {
              type: 'string',
              label: '方案 ID',
              tableOption: { width: 170 },
              detailPanelOption: {},
            },
            title: {
              type: 'string',
              label: '方案名称',
              tableOption: { width: 200 },
              searchOption: { comType: 'input' },
              createFormOption: { comType: 'input' },
              editFormOption: { comType: 'input' },
              detailPanelOption: {},
            },
            templateName: {
              type: 'string',
              label: '户型模板',
              tableOption: { width: 140 },
              detailPanelOption: {},
            },
            presetName: {
              type: 'string',
              label: '风格方案',
              tableOption: { width: 120 },
              detailPanelOption: {},
            },
            areaSqm: {
              type: 'number',
              label: '面积(㎡)',
              tableOption: { width: 90 },
              detailPanelOption: {},
            },
            budgetCny: {
              type: 'number',
              label: '预估预算(¥)',
              tableOption: { width: 110 },
              detailPanelOption: {},
            },
            score: {
              type: 'number',
              label: '体检分',
              tableOption: { width: 85 },
              detailPanelOption: {},
            },
            unlocked: {
              type: 'string',
              label: '解锁状态',
              tableOption: { width: 100 },
              searchOption: {
                comType: 'select',
                enumList: [
                  { label: '已解锁', value: 'yes' },
                  { label: '免费预览', value: 'no' },
                ],
              },
              editFormOption: {
                comType: 'select',
                enumList: [
                  { label: '已解锁', value: 'yes' },
                  { label: '免费预览', value: 'no' },
                ],
              },
              detailPanelOption: {},
            },
            updatedAt: {
              type: 'string',
              label: '更新时间',
              tableOption: { width: 175 },
              detailPanelOption: {},
            },
          },
          required: ['title'],
        },
        tableConfig: {
          headerButtons: [],
          rowButtons: [
            {
              label: '详情',
              eventKey: 'showComponent',
              eventOption: { comName: 'detailPanel' },
              type: 'info',
            },
            {
              label: '编辑',
              eventKey: 'showComponent',
              eventOption: { comName: 'editForm' },
              type: 'warning',
            },
            {
              label: '删除',
              eventKey: 'remove',
              eventOption: {
                params: { id: 'schema::id' },
              },
              type: 'danger',
            },
          ],
        },
        searchConfig: {},
        componentConfig: {
          editForm: { mainKey: 'id', title: '编辑改造方案', saveBtnText: '更新' },
          detailPanel: { mainKey: 'id', title: '方案详情' },
        },
      },
    },
  ],
};
