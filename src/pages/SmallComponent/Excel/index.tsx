import {
  CustomPageContainer,
} from '@/components';
import { ExportExcel } from 'pc1205_packages';
import { Table, Button } from 'antd';

const Index = () => {
  return (
    <CustomPageContainer title="前端导出excel表格文件">
      <ExportExcel
        columns={[
          {
            title: '列1',
            dataIndex: 'key1',
            // renderText 用法同antd table中的renderText 导出表格时需要返回字符串或数字 不能返回dom节点
            renderText: (text, record, index) => record.key1,
            // width为列宽 一般情况下默认10
            width: 10,
            // onCell 用法同antd onCell 返回行合并列合并情况
            onCell: () => {
              return {
                rowSpan: 1,
                colSpan: 1,
              }
            }
          },
          {
            title: '列2',
            dataIndex: 'key2',
          },
          {
            title: '列3',
            dataIndex: 'key3',
          },
          {
            title: '列4',
            dataIndex: 'key4',
          },
          {
            title: '列5',
            dataIndex: 'key5',
          },
        ]}
        dataSource={[
          {
            id: 1,
            key1: 12,
            key2: 12,
            key3: 12,
            key4: 12,
            key5: 12,
          },
          {
            id: 2,
            key1: 13,
            key2: 13,
            key3: 13,
            key4: 13,
            key5: 13,
          },
        ]}
        // 要导出的数据可以直接通过dataSource传入 也可设置请求后导出
        request={async () => {
          // request需要固定返回一个data对象
          return {
            data: [],
          }
        }}
        afterExport={() => {
          console.log('导出完成')
        }}
        fileName="导出的文件名"
      >
        <Button>导出</Button>
      </ExportExcel>
      <Table
        columns={[
          {
            title: '列1',
            dataIndex: 'key1',
          },
          {
            title: '列2',
            dataIndex: 'key2',
          },
          {
            title: '列3',
            dataIndex: 'key3',
          },
          {
            title: '列4',
            dataIndex: 'key4',
          },
          {
            title: '列5',
            dataIndex: 'key5',
          },
        ]}
        dataSource={[
          {
            id: 1,
            key1: 12,
            key2: 12,
            key3: 12,
            key4: 12,
            key5: 12,
          },
          {
            id: 2,
            key1: 13,
            key2: 13,
            key3: 13,
            key4: 13,
            key5: 13,
          },
        ]}
        rowKey="id"
      />
    </CustomPageContainer>
  )
};

export default Index;
