import { Button, Affix, Menu, Card, Collapse, Divider, List, Space, InputNumber, Descriptions, FloatButton } from "antd"
import { useNavigate } from "react-router-dom"
import { useRef } from "react";
import { TripPlan } from "../types"
import { XMarkdown } from '@ant-design/x-markdown';
import '../assets/styles/Result.css';

export default function Result() {

    const activeSection = useRef<string | null>(null)

    console.log('Rendering Result component...')
    const data = sessionStorage.getItem('tripPlan')
    let tripPlan: TripPlan | null = null
    if (data) {
        tripPlan = JSON.parse(data)
        console.log('Retrieved trip plan from sessionStorage: ', tripPlan)
    }

    const navigate = useNavigate()

    const goBack = () => {
        navigate('/')
    }

    const scrollToSection = ({ key }: { key: string }) => {
        activeSection.current = key
        const element = document.getElementById(key)
        if (element) {
            element.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    return (
        tripPlan &&
        <div className="result-container">
            <div className="page-header">
                <Button className="back-button" size="large" onClick={goBack}>
                    ← 返回首页
                </Button>
            </div>

            <div className="content-wrapper">
                <div className="side-nav">
                    <Affix offsetTop={80}>
                        <Menu mode="inline" selectedKeys={[activeSection.current || 'overview']} onClick={scrollToSection} >
                            <Menu.Item key="overview"><span>📋 行程概览</span></Menu.Item>
                            <Menu.Item key="budget">💰 预算明细</Menu.Item>
                            <Menu.Item key="map">📍 景点地图</Menu.Item>
                            <Menu.SubMenu key="days" title="📅 每日行程">
                                {tripPlan?.days.map((dayPlan, index) => (
                                    <Menu.Item key={`day-${index + 1}`}>第 {index + 1} 天</Menu.Item>
                                ))}
                            </Menu.SubMenu>
                            <Menu.Item key="weather">☀️ 天气信息</Menu.Item>
                        </Menu>
                    </Affix>
                </div>

                <div className="main-content" style={{ padding: '20px' }}>
                    {/* === 顶部信息区：左侧概览 + 预算，右侧地图 === */}
                    <div
                        className="top-info-section">
                        {/* 左侧 */}
                        <div className="left-info" >
                            {/* 行程概览 */}
                            <Card
                                id="overview"
                                title={`${tripPlan.city}旅行计划`}
                                variant="borderless"
                                className="overview-card"
                            >
                                <div className="overview-content">
                                    <div className="info-item">
                                        <span className="info-label" >📅 日期:</span>
                                        <span className="info-value">{tripPlan.start_date} 至 {tripPlan.end_date}</span>
                                    </div>
                                    <div className="info-item">
                                        <span className="info-label">💡 建议:</span>
                                        <XMarkdown className="info-value" content={tripPlan.overall_suggestions}/>
                                    </div>
                                </div>
                            </Card>

                            {/* 预算明细 */}
                            {tripPlan.budget && (
                                <Card
                                    id="budget"
                                    title="💰 预算明细"
                                    variant="borderless"
                                    className="budget-card"
                                >
                                    <div
                                        className="budget-grid"
                                    >
                                        <div className="budget-item">
                                            <div className="budget-label">景点门票</div>
                                            <div className="budget-value">¥{tripPlan.budget.total_attractions}</div>
                                        </div>
                                        <div className="budget-item">
                                            <div className="budget-label">酒店住宿</div>
                                            <div className="budget-value">¥{tripPlan.budget.total_hotels}</div>
                                        </div>
                                        <div className="budget-item">
                                            <div className="budget-label">餐饮费用</div>
                                            <div className="budget-value">¥{tripPlan.budget.total_meals}</div>
                                        </div>
                                        <div className="budget-item">
                                            <div className="budget-label">交通费用</div>
                                            <div className="budget-value">¥{tripPlan.budget.total_transportation}</div>
                                        </div>
                                    </div>

                                    <div
                                        className="budget-total"
                                    >
                                        <span className="total-label">预估总费用</span>
                                        <span className="total-value">¥{tripPlan.budget.total}</span>
                                    </div>
                                </Card>
                            )}
                        </div>

                        {/* 右侧地图 */}
                        <div className="right-map">
                            <Card
                                id="map"
                                title="📍 景点地图"
                                variant="borderless"
                                className="map-card"
                            >
                                <div id="amap-container" style={{ width: '100%', height: '400px' }}></div>
                            </Card>
                        </div>
                    </div>

                    {/* === 每日行程 === */}
                    <Card
                        title="📅 每日行程"
                        variant="borderless"
                        className="days-card"
                    >
                        <Collapse
                            accordion={true}
                        >
                            {tripPlan.days.map((day, index) => (
                                <Collapse.Panel
                                    key={index}
                                    id={`day-${index}`}
                                    header={
                                        <div className="day-header" >
                                            <span className="day-title">第{day.day_index + 1}天</span>
                                            <span className="day-date">{day.date}</span>
                                        </div>
                                    }
                                >
                                    {/* 行程基本信息 */}
                                    <div className="day-info">
                                        <div className="info-row" >
                                            <span className="label" >📝 行程描述:</span>
                                            <span className="value">{day.description}</span>
                                        </div>
                                        <div className="info-row" >
                                            <span className="label" >🚗 交通方式:</span>
                                            <span className="value">{day.transportation}</span>
                                        </div>
                                        <div className="info-row">
                                            <span className="label" >🏨 住宿:</span>
                                            <span className="value">{day.accommodation}</span>
                                        </div>
                                    </div>

                                    {/* 景点安排 */}
                                    <Divider titlePlacement="left">🎯 景点安排</Divider>
                                    <List
                                        dataSource={day.attractions}
                                        grid={{ gutter: 16, column: 2 }}
                                        renderItem={(item, attrIndex) => (
                                            <List.Item>
                                                <Card
                                                    title={item.name}
                                                    size="small"
                                                    className="attraction-card"

                                                >
                                                    {/* 图片 */}
                                                    <div className="attraction-image-wrapper">
                                                        <img
                                                            alt={item.name}
                                                            className="attraction-image"
                                                        />
                                                        <div
                                                            className="attraction-badge"

                                                        >
                                                            <span className="badge-number">{attrIndex + 1}</span>
                                                        </div>
                                                        {item.ticket_price && (
                                                            <div
                                                                className="price-tag"
                                                            >
                                                                ¥{item.ticket_price}
                                                            </div>
                                                        )}
                                                    </div>


                                                    <div>
                                                        <p><strong>地址:</strong> {item.address}</p>
                                                        <p><strong>游览时长:</strong> {item.visit_duration}分钟</p>
                                                        <p><strong>描述:</strong> {item.description}</p>
                                                        {item.rating && <p><strong>评分:</strong> {item.rating}⭐</p>}
                                                    </div>

                                                </Card>
                                            </List.Item>
                                        )}
                                    />


                                    {/* 酒店 */}
                                    {day.hotel && (
                                        <>
                                            <Divider titlePlacement="left">🏨 住宿推荐</Divider>
                                            <Card size="small" className="hotel-card">
                                                <div className="hotel-title">
                                                    {day.hotel.name}
                                                </div>
                                                <Descriptions column={2} size="small" bordered={false} >
                                                    <Descriptions.Item label="地址">{day.hotel.address}</Descriptions.Item>
                                                    <Descriptions.Item label="类型">{day.hotel.type}</Descriptions.Item>
                                                    <Descriptions.Item label="价格范围">{day.hotel.price_range}</Descriptions.Item>
                                                    <Descriptions.Item label="评分">{day.hotel.rating}⭐</Descriptions.Item>
                                                    <Descriptions.Item label="距离" span={2}>{day.hotel.distance}</Descriptions.Item>
                                                </Descriptions>
                                            </Card>
                                        </>
                                    )}

                                    {/* 餐饮 */}
                                    <Divider titlePlacement="left">🍽️ 餐饮安排</Divider>
                                    <Descriptions column={1} bordered size="small">
                                        {day.meals.map((meal, i) => (
                                            <Descriptions.Item key={i} label={meal.type}>
                                                {meal.name} {meal.description && `- ${meal.description}`}
                                            </Descriptions.Item>
                                        ))}
                                    </Descriptions>
                                </Collapse.Panel>
                            ))}
                        </Collapse>
                    </Card>

                    {/* 天气信息 */}
                    {tripPlan.weather_info && tripPlan.weather_info.length > 0 && (
                        <Card
                            id="weather"
                            title="天气信息"
                            variant="borderless"
                            style={{ marginTop: 20 }}
                        >
                            <List
                                dataSource={tripPlan.weather_info}
                                grid={{ gutter: 16, column: 3 }}
                                renderItem={(item) => (
                                    <List.Item>
                                        <Card size="small" className="weather-card">
                                            <div className="weather-date">
                                                {item.date}
                                            </div>
                                            <div className="weather-info-row" >
                                                <span className="weather-icon">☀️</span>
                                                <div>
                                                    <div className="weather-label">白天</div>
                                                    <div className="weather-value">{item.day_weather} {item.day_temp}°C</div>
                                                </div>
                                            </div>
                                            <div className="weather-info-row">
                                                <span className="weather-icon">🌙</span>
                                                <div>
                                                    <div className="weather-label">夜间</div>
                                                    <div className="weather-value">{item.night_weather} {item.night_temp}°C</div>
                                                </div>
                                            </div>
                                            <div className="weather-wind">💨 {item.wind_direction} {item.wind_power}</div>
                                        </Card>
                                    </List.Item>
                                )}
                            />
                        </Card>
                    )}

                </div>
            </div>

            <FloatButton.BackTop visibilityHeight={300}>
                <div className="back-top-button">
                    ↑
                </div>
            </FloatButton.BackTop>
        </div>
    )
}