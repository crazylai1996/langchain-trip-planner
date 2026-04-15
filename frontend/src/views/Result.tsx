import { Button, Affix, Menu, Card, Collapse, Divider, List, Space, InputNumber, Descriptions, FloatButton } from "antd"
import { useNavigate } from "react-router-dom"
import { useRef, useState, useEffect } from "react";
import { TripPlan } from "../types"
import { XMarkdown } from '@ant-design/x-markdown';
import AMapLoader from '@amap/amap-jsapi-loader';
import { getAMap } from "../services/amap";
import '../assets/styles/Result.css';

let map: any = null
export default function Result() {

    const [activeSection, setActiveSection] = useState<string | null>(null)

    console.log('Rendering Result component...')
    const data = sessionStorage.getItem('tripPlan')
    let tripPlan: TripPlan | null = null
    if (data) {
        tripPlan = JSON.parse(data)
        console.log('Retrieved trip plan from sessionStorage: ', tripPlan)
    }

    //添加景点标记
    const addAttractionMarkers = (AMap: any) => {
        if (!tripPlan) return

        const markers: any[] = []
        const allAttractions: any[] = []

        // 收集所有景点
        tripPlan.days.forEach((day, dayIndex) => {
            day.attractions.forEach((attraction, attrIndex) => {
                if (attraction.location && attraction.location.longitude && attraction.location.latitude) {
                    allAttractions.push({
                        ...attraction,
                        dayIndex,
                        attrIndex
                    })
                }
            })
        })

        // 创建标记
        allAttractions.forEach((attraction, index) => {
            const marker = new AMap.Marker({
                position: [attraction.location.longitude, attraction.location.latitude],
                title: attraction.name,
                label: {
                    content: `<div style="background: #4CAF50; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px;">${index + 1}</div>`,
                    offset: new AMap.Pixel(0, -30)
                }
            })

            // 创建信息窗口
            const infoWindow = new AMap.InfoWindow({
                content: `
        <div style="padding: 10px;">
          <h4 style="margin: 0 0 8px 0;">${attraction.name}</h4>
          <p style="margin: 4px 0;"><strong>地址:</strong> ${attraction.address}</p>
          <p style="margin: 4px 0;"><strong>游览时长:</strong> ${attraction.visit_duration}分钟</p>
          <p style="margin: 4px 0;"><strong>描述:</strong> ${attraction.description}</p>
          <p style="margin: 4px 0; color: #1890ff;"><strong>第${attraction.dayIndex + 1}天 景点${attraction.attrIndex + 1}</strong></p>
        </div>
      `,
                offset: new AMap.Pixel(0, -30)
            })

            // 点击标记显示信息窗口
            marker.on('click', () => {
                infoWindow.open(map, marker.getPosition())
            })

            markers.push(marker)
        })

        // 添加标记到地图
        map.add(markers)

        // 自动调整视野以包含所有标记
        if (allAttractions.length > 0) {
            map.setFitView(markers)
        }

    }

    useEffect(() => {
        requestAnimationFrame(() => {
            getAMap().then((AMap) => {
                // 创建地图实例
                map = new AMap.Map('amap-container', {
                    zoom: 12,
                    center: [116.397128, 39.916527], // 默认中心点(北京)
                    viewMode: '3D'
                })
                // 添加景点标记
                addAttractionMarkers(AMap)
            }).catch((error) => {
                console.error('Failed to load AMap: ', error)
            })
        });
        return () => {
            if (map) {
                map.destroy()
                map = null
            }
        }
    }, [tripPlan])



    const navigate = useNavigate()

    const goBack = () => {
        navigate('/')
    }

    const scrollToSection = ({ key }: { key: string }) => {
        setActiveSection(key)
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
                        <Menu mode="inline" selectedKeys={[activeSection || 'overview']} onClick={scrollToSection} >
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
                                        <XMarkdown className="info-value" content={tripPlan.overall_suggestions} />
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
                                <div id="amap-container" ></div>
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